import Panel from '@/components/Panel';
import Separator from '@/components/Separator';
import PdfViewer from '@/components/PdfViewer';

export default function Enc1102_MWOW() {
    return (
        <div>
            <h1>-- multiple ways of writing --</h1>
            <Separator/>
            <Panel padding={10}>
                <b>Students will be able to purposefully integrate multimodality, multiple languages, and/or multiliteracies into writing products to support their goals.</b>
            </Panel>
            <Separator/>
            <Panel padding={10}>
                <b>// artifact 1 - Project 2 Draft 4</b>
                <Separator/>
                <PdfViewer source="/documents/enc1102/Project2-Draft4.pdf"/>
                <Separator/>
                <p>This is the final draft for my Project 2, and it effectively hits the points of this outcome.</p>
                <p>In Project 2, we are forced to understand Stuart Selber's three multiliteracies framework, which ties in very nicely with the outcome of "Multiple Ways Of Writing".</p>
                <p>This framework states that there are three main multiliteracies: functional literacy, critical literacy, and rhetorical literacy.</p>
                <p>Functional literacy was met through the use of a word processor for writing the paper, the UCF library for gathering secondary sources, and Reddit for gathering primary data.</p>
                <p>Critical literacy was met through actively filtering out bad or unreliable data and sources and actively questioning each choice throughout the research and writing processes.</p>
                <p>Rhetorical literacy was met through the paper itself by using rhetoric to create a more meaningful and impactful work.</p>
                <p>Looking at that, Project 2 in this state clearly reflects the integration of multiliteracies for the outcome, but it also meets multimodality, too.</p>
                <p>Multiodality is met through the data table for the results section, which helps readers understand the data in a more visual form and makes it easier to both explain the findings and read about them.</p>
            </Panel>
            <Separator/>
            <Panel padding={10}>
                <b>// artifact 2 - ENC1102 ePortfolio</b>
                <Separator/>
                <Panel padding={10}>
                    <a href="rileyelirious.github.io/enc1102" className="text-tertiary text-4xl">--&gt; rileyelirious.github.io/enc1102 &lt;--</a>
                </Panel>
                <Separator/>
                <p>Yes, the ePortfolio mentioning the ePortfolio, how funny!</p>
                <p>Really though, it does demonstrate the benefits of multimodality well and it is very relevant to this course.</p>
                <p>Often, reflection is the best way to improve in something, so being able to craft and view important reflections on coursework can help us become better writers.</p>
                <p>With the ePortfolio, it gives us that and more.</p>
                <p>We are given both a place to hold these reflections and a place to present them in unique ways that make them more engaging and more organized.</p>
                <p>With the multimodality of a website, it makes the reflections more organized, understandable, engaging, and synthesizes reflections with coursework, elegantly demonstrating the learning outcome.</p>
            </Panel>
        </div>
    );
}