import SectionEditor,{type Field,type Section} from '../../components/SectionEditor';
const heading:Field={key:'heading',label:'Heading'};
const mainHeading:Field={key:'mainHeading',label:'Main heading'};
const subHeading:Field={key:'subHeading',label:'Subheading'};
const description:Field={key:'description',label:'Description',kind:'textarea'};
const image:Field={key:'image',label:'Image',kind:'image'};
const icon:Field={key:'icon',label:'Icon',kind:'image'};
const cardFields=[icon,heading,description];
const sections:Section[]=[
 {key:'hero',label:'Hero',fields:[image,heading,subHeading]},
 {key:'capabilities',label:'Capabilities',fields:[mainHeading,{key:'title',label:'Title'},description,image]},
 {key:'visionMission',label:'Vision & Mission',fields:[{key:'visionDescription',label:'Vision description',kind:'textarea'},{key:'missionDescription',label:'Mission description',kind:'textarea'},{key:'images',label:'Image',kind:'image',fixed:3}]},
 {key:'values',label:'Values',fields:[mainHeading,{key:'cards',label:'Card',repeat:true,group:cardFields}]},
 {key:'whyUs',label:'Why Us',fields:[mainHeading,subHeading,{key:'cards',label:'Card',repeat:true,group:[...cardFields,{key:'highlightValue',label:'Highlight value (e.g. 50+, 100%, ISO 9001)'},{key:'highlightDescription',label:'Highlight description',kind:'textarea'}]}]}
];
export default function AboutUs(){return <SectionEditor module="about-us" title="About Us" description="Manage Hero, Capabilities, Vision & Mission, Values and Why Us." sections={sections}/>;}
