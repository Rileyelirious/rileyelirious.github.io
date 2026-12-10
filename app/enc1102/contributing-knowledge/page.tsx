import Panel from '@/components/Panel';
import Separator from '@/components/Separator';
import PdfViewer from '@/components/PdfViewer';

export default function Enc1102_Contributing_Knowledge() {
    return (
        <div>
            <h1>-- contributing knowledge --</h1>
            <Separator/>
            <Panel padding={10}>
                <b>Students will be able to draw conclusions based on analysis and interpretation of primary evidence and place that work in conversation with other source materials.</b>
            </Panel>
            <Separator/>
            <Panel padding={10}>
                <b>// artifact 1 - Project 2 Draft 4</b>
                <Separator/>
                <PdfViewer source="/documents/enc1102/Project2-Draft4.pdf"/>
                <Separator/>
                <p>In the fourth draft of Project 2, primary data is often juxtaposed with the secondary sources collected for the paper, cleanly meeting the outcome.</p>
                <p>With this juxtaposition, it allows for better analysis of the collected information.</p>
                <p>For example, on page 8, the paper written by Deng that centers around the Google Maps VGI initiative is used to get another angle to verify the claim of Comment #28.</p>
                <p>With this, it was then concluded that developers see unpaid open-source work as valuable and as something companies should help pay for and support.</p>
                <p>This example clearly shows the learning outcome, and is possibly one of the clearest examples of it.</p>
            </Panel>
            <Separator/>
            <Panel padding={10}>
                <b>// artifact 2 - This is Water (Questions + Reflection)</b>
                <Separator/>
                <div className="flex">
                    <PdfViewer source="/documents/enc1102/thisiswater_part1.pdf"/>
                    <PdfViewer source="/documents/enc1102/thisiswater_part2.pdf"/>
                </div>
                <Separator/>
                <p>These answers were in response to questions asked about the video "This is Water", a video that basically talks about how you can make the choice to alter your world view to be more considerate to live a happier life.</p>
                <p>This meets the outcome because I was presented with primary evidence (the video) and put that in conversation with my own life experiences (other source materials).</p>
                <p>Besides that, all of the questions required analysis and interpretation of the video.</p>
                <p>For example, question 2 requires my analysis of the video, what it says about choice's role in life, and me incorporating my own experience into that to further the analysis.</p>
            </Panel>
        </div>
    );
}