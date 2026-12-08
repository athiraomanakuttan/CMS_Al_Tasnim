import SectionEditor,{type Section} from '../../components/SectionEditor';
const sections:Section[]=[
 {key:'hero',label:'Hero',fields:[{key:'heading',label:'Heading'},{key:'subHeading',label:'Subheading'},{key:'image',label:'Banner image',kind:'image'}]},
 {key:'news',label:'News',fields:[{key:'items',label:'News item',repeat:true,group:[{key:'date',label:'Date',kind:'date'},{key:'heading',label:'Heading'},{key:'description',label:'Description',kind:'textarea',rows:12,maxLength:100000},{key:'image',label:'Image',kind:'image'}]}]}
];
export default function News(){return <SectionEditor module="news" title="News" description="Manage the news page banner and articles." sections={sections}/>;}
