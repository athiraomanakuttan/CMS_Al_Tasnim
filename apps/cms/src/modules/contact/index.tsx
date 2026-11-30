import SectionEditor, {type Field,type Section} from '../../components/SectionEditor';
const text=(key:string,label:string,kind?:Field['kind']):Field=>({key,label,kind});
const heading=text('heading','Heading'),image=text('image','Image','image');
const sections:Section[]=[
 {key:'banner',label:'Banner',fields:[image,heading]},
 {key:'getInTouch',label:'Get in touch with us',fields:[text('heading','Main heading'),image,text('companyName','Company name'),text('location','Location'),text('email','Email ID'),text('website','Website'),text('contactNumber','Contact number')]},
 {key:'enquiry',label:'Enquiry',fields:[heading,text('subHeading','Sub heading'),text('location','Location'),text('telephone','Telephone'),text('email','Email'),text('website','Website')]},
 {key:'whatWeCanHelpWith',label:'What we can help with',fields:[{key:'items',label:'Option',repeat:true,group:[text('label','Label')]}]}
];
export default function Contact(){return <SectionEditor module="contact" title="Contact us" description="Manage contact page content and enquiry options." sections={sections}/>;}
