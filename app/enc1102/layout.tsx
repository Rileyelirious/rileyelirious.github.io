import "@/app/globals.css";
import Background from '@/components/Background';
import Section from '@/components/Section';
import Panel from '@/components/Panel';
import Navigation from '@/components/Navigation';
import NavButton from '@/components/NavButton';
import Footer from '@/components/Footer';

export const metadata = { title: "riley's website" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <Section theme="theme-school">
      <Background/>
      <Navigation>
        <NavButton name="<- to main site" route="/"/>
        <NavButton name="home" route="/enc1102"/>
        <NavButton name="generating inquiry" route="/enc1102/generating-inquiry"/>
        <NavButton name="multiple ways of writing" route="/enc1102/multiple-ways-of-writing"/>
        <NavButton name="information literacy" route="/enc1102/information-literacy"/>
        <NavButton name="research genre production" route="/enc1102/research-genre-production"/>
        <NavButton name="contributing knowledge" route="/enc1102/contributing-knowledge"/>
        <NavButton name="revision" route="/enc1102/revision"/>
        <NavButton name="writing group" route="/enc1102/writing-group"/>
      </Navigation>
      <Panel className="w-3/4 min-h-lvh mb-30 text-xl" padding={5} as="div">
        {children}
      </Panel>
      <Footer/>
    </Section>
  );
}