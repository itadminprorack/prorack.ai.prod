import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
export const registeredAddress={ '@type':'PostalAddress', streetAddress:'Flat No. 303, 3rd Floor, Mahalaxmi Apartments, W M Pally', addressLocality:'Secunderabad', addressRegion:'Telangana', postalCode:'500026', addressCountry:'IN' };
export const registeredText='Flat No. 303, 3rd Floor, Mahalaxmi Apartments, W M Pally, Secunderabad, Hyderabad, Telangana 500026, India';
export const factoryText='C/o Dukes Industrial Park, Kodicherla Village, Kothur Mandal, Ranga Reddy District, Hyderabad, Telangana 509228, India';
const locationAnswer=`ProRack Storage Solutions has its registered office at ${registeredText}. Its factory is at ${factoryText}. The company serves projects across India and supports Middle East export projects.`;
export function fixAddresses(html){
 html=html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,(block,json)=>{
  const data=JSON.parse(json);
  for(const node of data['@graph']||[data]){
   if(node['@type']==='Organization'&&node['@id']==='https://prorack.ai/#organization')node.address={...registeredAddress};
   // LocalBusiness describes the physical manufacturing facility; retain its factory address.
   if(node['@type']==='FAQPage')for(const q of node.mainEntity||[])if(['Where is ProRack based?','Where is ProRack Storage Solutions located?'].includes(q.name))q.acceptedAnswer.text=locationAnswer;
  }
  return `<script type="application/ld+json">\n${JSON.stringify(data,null,2)}\n</script>`;
 });
 html=html.replace(/(<details><summary>(?:Where is ProRack based\?|Where is ProRack Storage Solutions located\?)<\/summary><p>)[\s\S]*?(<\/p><\/details>)/g,`$1${locationAnswer}$2`);
 html=html.replace('REGISTERED OFFICE LOCATION','FACTORY LOCATION').replace('Hyderabad Headquarters','Kothur Manufacturing Facility');
 html=html.replace('Corporate Identity &amp; Headquarters','Corporate Identity &amp; Locations').replace('>Company Address</strong>','>Factory Address</strong>').replace('>Factory and head office</th>','>Factory / Manufacturing Facility</th>');
 if(html.includes('FACTORY LOCATION')&&!html.includes('id="registered-office-address"'))html=html.replace('<span style="color:#252d29;font-size:11px;font-weight:500;letter-spacing:.1em;text-transform:uppercase;">FACTORY LOCATION</span>',`<section id="registered-office-address" aria-labelledby="registered-office-title"><h3 id="registered-office-title">Registered Office</h3><p>${registeredText}</p></section><span style="color:#252d29;font-size:11px;font-weight:500;letter-spacing:.1em;text-transform:uppercase;">FACTORY LOCATION</span>`);
 if(html.includes('>Factory / Manufacturing Facility</th>')&&!html.includes('<th scope="row">Registered office</th>'))html=html.replace('<tr><th scope="row">Factory / Manufacturing Facility</th>',`<tr><th scope="row">Registered office</th><td>${registeredText}</td></tr>\n            <tr><th scope="row">Factory / Manufacturing Facility</th>`);
 html=html.replace(/<p>ProRack Storage Solutions India Private Limited &middot; Dukes Industrial Park,[^<]*<\/p>/g,`<p>ProRack Storage Solutions India Private Limited<br><strong>Registered Office:</strong> ${registeredText}<br><strong>Factory:</strong> ${factoryText}</p>`);
 return html.trimEnd()+'\n';
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 let count=0;for(const file of fs.readdirSync('.').filter(f=>f.endsWith('.html'))){const before=fs.readFileSync(file,'utf8'),after=fixAddresses(before);if(before!==after){fs.writeFileSync(file,after);count++;}}
 let llms=fs.readFileSync('llms.txt','utf8');
 llms=llms.replace(/^- \*\*Address\*\*:.*$/m,`- **Registered office**: ${registeredText}\n- **Factory / manufacturing facility**: ${factoryText}`);
 fs.writeFileSync('llms.txt',llms);
 console.log(`Separated registered office and factory addresses in ${count} pages and llms.txt.`);
}
