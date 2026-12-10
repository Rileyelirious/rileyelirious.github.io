import Panel from '@/components/Panel';
import Separator from '@/components/Separator';
import PdfViewer from '@/components/PdfViewer';

export default function Enc1102_RGP() {
    return (
        <div>
            <h1>-- research genre production --</h1>
            <Separator/>
            <Panel padding={10}>
                <b>Students will be able to produce writing that demonstrates their ability to navigate choices and constraints in a variety of public and/or academic research genres that matter to specific communities.</b>
            </Panel>
            <Separator/>
            <Panel padding={10}>
                <b>// artifact 1 -- Project 2: Draft 1</b>
                <Separator/>
                <PdfViewer source="/documents/enc1102/Project2-Draft1.pdf"/>
                <Separator/>
                <p>Project 2 is a great example of writing in a research genre where I can pick out specific choices that were made and some constraints I had to follow.</p>
                <p>This assignment asks us to find a research question that centers around online communities and seek that answer out with scholarly sources to back up primary data and analysis.</p>
                <p>In this artifact, I wrote about a question regarding free digital labor in a specific niche. To accomplish this, I made it clear that this covers a gap in research and focused the research on covering that gap.</p>
                <p>By focusing the research in on the niche, I made a choice that works into this genre. It also creates constraints that I work around, like previous research.</p>
                <p>I addressed this constraint in the literature review portion, where I go over previous research done in the field of study and what should be known before entering the niche of research that will be covered.</p>
            </Panel>
            <Separator/>
            <Panel padding={10}>
                <b>// artifact 2 -- Project 2: Draft 2</b>
                <Separator/>
                <PdfViewer source="/documents/enc1102/Project2-Draft2.pdf"/>
                <Separator/>
                <p>Draft 2 of Project 2 was a bit more directly connected to this learning outcome than the other drafts, mainly because it leaned into the research aspect of the research paper.</p>
                <p>Draft 2 included the first draft of my results and analysis sections for Project 2.</p>
                <p>Doing these sections wasn't too hard, but the collection and coding of data was a bit more laborious.</p>
                <p>Even so, that coding allowed me to use my results section to display my hard work in a beautiful categorized table.</p>
                <p>In addition to this, it made the summary of results easier and it made my analysis more clear and concise.</p>
                <p>Looping back to the outcome, I have demonstrated my abilities to navigate choices and constraints within the research genre by carefully selecting how I present my data and using that constraint to produce meaningful summarization and analysis of what is presented.</p>
            </Panel>
        </div>
    );
}