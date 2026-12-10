import { useParams, Navigate } from 'react-router-dom';
import SectionEditor,{type Field,type Section} from '../../components/SectionEditor';
const heading:Field={key:'heading',label:'Heading'};
const description:Field={key:'description',label:'Description',kind:'textarea'};
const image:Field={key:'image',label:'Image',kind:'image'};
const number:Field={key:'number',label:'Number',kind:'number'};
const sections:Section[]=[
 {key:'hero',label:'Hero',fields:[image,heading,{key:'subHeading',label:'Subheading'}]},
 {key:'whatWeDo',label:'What We Do',fields:[heading,description,image,{key:'cards',label:'Card',repeat:true,group:[number,image,heading,description]}]},
 {key:'ourCapabilities',label:'Our Capabilities',fields:[heading,description,{key:'cards',label:'Numbered card',repeat:true,group:[number,heading,description]},{key:'additionalCards',label:'Additional card',repeat:true,group:[heading,{key:'subHeading',label:'Subheading'},description]}]}
];
export default function Service(){const {slug}=useParams();if(!slug||!/^service-[1-4]$/.test(slug))return <Navigate to="/services/service-1" replace/>;return <SectionEditor key={slug} module={'services/'+slug} title={'Services '+slug.slice(-1)} description="Manage Hero, What We Do and Our Capabilities. Numbered cards are sorted numerically in the public API." sections={sections}/>;}
