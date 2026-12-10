import Panel from '@/components/Panel';
import Separator from '@/components/Separator';
import PdfViewer from '@/components/PdfViewer';

export default function Enc1102_Information_Literacy() {
    return (
        <div>
            <h1>-- information literacy --</h1>
            <Separator/>
            <Panel padding={10}>
                <b>Students will be able to evaluate and act on criteria for relevance, credibility, and ethics when gathering, analyzing, and presenting primary and secondary source materials.</b>
            </Panel>
            <Separator/>
            <Panel padding={10}>
                <b>// artifact 1 -- Project 1A: Annotated Bibliography</b>
                <Separator/>
                <PdfViewer source="/documents/enc1102/AnnotatedBibliography-Project1A.pdf"/>
                <Separator/>
                <p>This artifact is a build-up to Project 2, which will be a research paper set out to answer the question that I'm collecting sources for here.</p>
                <p>The annotated bibliography is a perfect example of the outcome of information literacy, as it requires me to gather, analyze, and present my sources as an assignment.</p>
                <p>As you can see, I collected five secondary sources from the UCF online library. I evaluated and acted on the criteria of relevance, credibiliy, and ethics.</p>
                <p>For relevance, I made my case for each source within the annotated bibliography how these sources are relevant to the question. I also checked each source for credibility by looking at the works cited in each as well as what the UCF library said.</p>
                <p>This evaluation allowed me to act on it, analyzing and presenting my sources in this artifact in the context of preparation for my Project 2.</p>
                <p>By evaluating and acting based on those criteria (relevance, credibility, ethics) while gathering, analyzing, and presenting my sources, this artifact is a prime example of information literacy.</p>
            </Panel>
            <Separator/>
            <Panel padding={10}>
                <b>// artifact 2 -- Project 1B: Research Proposal</b>
                <Separator/>
                <PdfViewer source="/documents/enc1102/ResearchProposal-Project1B.pdf"/>
                <Separator/>
                <p>The research proposal of Project 1B isn't very connected to this outcome, but I thought it would be a helpful addition regardless.</p>
                <p>For this assignment, I proposed my first research question and some details on how I will complete that research in the future and why this research is important to begin with.</p>
                <p>This assignment relates to the outcome by talking on how I will gather my data and how I will act on the relevance, credibility, and ethics of the sources I look at.</p>
                <p>Additionally, I also look at how these sources will help me analyze each other, which helps in showing the understanding and fulfillment of the criteria.</p>
            </Panel>
        </div>
    );
}