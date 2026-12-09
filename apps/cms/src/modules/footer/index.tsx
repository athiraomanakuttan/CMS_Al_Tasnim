import SectionEditor,{type Section} from '../../components/SectionEditor';
const sections:Section[]=[
 {key:'branding',label:'Logo & Description',fields:[{key:'logo',label:'Footer logo',kind:'image'},{key:'description',label:'Description',kind:'textarea'}]},
 {key:'linkGroups',label:'Link Sections',fields:[{key:'items',label:'Link section',repeat:true,group:[{key:'heading',label:'Heading (e.g. Company, Projects, More)'},{key:'links',label:'Link',repeat:true,group:[{key:'name',label:'Link name'},{key:'url',label:'Link URL',kind:'url'}]}]}]},
 {key:'socialMedia',label:'Social Media',fields:[{key:'heading',label:'Heading (e.g. Follow Us)'},{key:'items',label:'Social media',repeat:true,group:[{key:'name',label:'Platform name (accessible label)'},{key:'icon',label:'Social media icon',kind:'image'},{key:'url',label:'Profile URL',kind:'url'}]}]},
 {key:'copyright',label:'Copyright',fields:[{key:'text',label:'Copyright text'}]}
];
export default function Footer(){return <SectionEditor module="footer" title="Footer" description="Manage footer branding, navigation links, social media and copyright." sections={sections}/>;}
