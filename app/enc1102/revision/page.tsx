import Panel from '@/components/Panel';
import Separator from '@/components/Separator';
import PdfViewer from '@/components/PdfViewer';

export default function Enc1102_Revision() {
    return (
        <div>
            <h1>-- revision --</h1>
            <Separator/>
            <Panel padding={10}>
                <b>Students will be able to negotiate differences in and act with intention on feedback from readers when drafting, revising, and editing their writing.</b>
            </Panel>
            <Separator/>
            <Panel padding={10}>
                <b className="text-4xl">// draft 1</b>
                <Separator/>
                <PdfViewer source="/documents/enc1102/Project2-Draft1-Commented.pdf"/>
                <Separator/>
                <p>This is my first draft of Project 2, and this version also includes the feedback I received to use in draft 2.</p>
                <p>First, looking at the good stuff, it made me feel great that my first draft was received so well! It confirmed I had a good base to work off of, so that was reassuring as I headed into completing the rest of the required sections with Draft 2.</p>
                <p>Other than that, the criticisms here and there were helpful, because they gave me good ideas on how to improve and rework my paper to be an even stronger foundation.</p>
                <p>It was a good start overall! With this, I now have a couple small things to fix and then I can hop into the content of Draft 2, which will be the results and analysis portions.</p>
            </Panel>
            <Separator/>
            <Panel padding={10}>
                <b className="text-4xl">// draft 2</b>
                <Separator/>
                <PdfViewer source="/documents/enc1102/Project2-Draft2-Commented.pdf"/>
                <Separator/>
                <p>Now, we are on to draft 2. You can see that there were some improvements mentioned from the peer review of draft 1, and we now also have the extra sections required by the assignment.</p>
                <p>Most of the feedback on this were little nitpicks, and I didn't really agree with a lot of them. This ties more into the outcome point of acting with intention and negotiating differences on feedback.</p>
                <p>Feedback is important, but it is also important to use your own judgement in your writing. If you can't quite understand why you are changing something, it is probably not too smart to change it, and that is the same with feedback that you can refute with something that works objectively better.</p>
                <p>It is hard to see if I'm just being an idiot by not listening or disregarding feedback, but that is my general rule of thumb. At the end of the day, it is my paper, and if I don't see a point to change something, it would be better if I didn't. Of course, I must also do my best to understand, too.</p>
                <p>There was very important feedback here, and that was to explain the coding schema more.</p>
                <p>This feedback helped a lot, partly because of hitting the minimum word count, and partly because my coding schema wasn't very clear at that point.</p>
                <p>Taking the time to fully explain my schema will be very valuable, and we will see this in the next draft.</p>
            </Panel>
            <Separator/>
            <Panel padding={10}>
                <b className="text-4xl">// draft 3</b>
                <Separator/>
                <PdfViewer source="/documents/enc1102/Project2-Draft3.pdf"/>
                <Separator/>
                <p>This was the big one, draft 3. Funny story: the due date for draft 3 was supposed to be two weeks after "video feedback" was given, and I assumed this video feedback was the video we received for Project 1. This is why you'll see a draft 4!</p>
                <p>With draft 3, I tried getting a fully complete version of the paper. I implemented the changes I wanted to put in from draft 2's feedback, added some more, gave the tables borders to make the cells more visually distinct, and then formatted everything in APA.</p>
                <p>I was really proud of this, and I was also really happy to get this great feedback from my professor along with the video feedback he gave me on this draft.</p>
                <p>The one problem, though, was that I only had 3 sources and I used them very sparingly within the paper.</p>
                <p>One thing about me, I do NOT like going back and using sources, and that has been that way since I started writing essays.</p>
                <p>I do think this class has made it a little easier though, and this feedback along with the video I was given was very helpful in adding those needed sources for draft 4 to finish things off. I also took some of the feedback on other things and fixed up the other weak parts of the essay.</p>
            </Panel>
            <Separator/>
            <Panel padding={10}>
                <b className="text-4xl text-tertiary">// the final draft</b>
                <Separator/>
                <PdfViewer source="/documents/enc1102/Project2-Draft4.pdf"/>
                <Separator/>
                <p>The final draft of my Project 2 research paper! It is finally done! (and, I'm almost done with this ePortfolio. Woohoo!)</p>
                <p>As you can see, there are now 6 sources and there are a couple miniscule changes that make things work a lot better.</p>
                <p>I am very happy with how everything came out, and I am happy to be on to winter break. Thank you to everyone, and thank you for reading through my ePortfolio!</p>
            </Panel>
        </div>
    );
}