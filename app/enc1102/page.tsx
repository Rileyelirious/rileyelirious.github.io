import Separator from '@/components/Separator';
import Panel from '@/components/Panel';

export default function Enc1102_Home() {
    return (
        <div>
            <h1>-- ENC1102 ePortfolio --</h1>
            <Separator/>
            <Panel className="w-full text-left" padding={10}>
                <b>// what is this place?</b>
                <Separator/>
                <p>I am Riley Schillinger, a CS major attending UCF, and this is my ePortfolio for ENC1102!</p>
                <p>This ePortfolio houses reflections for each of the student learning outcomes within the class.</p>
                <p>On the right of the header, there are buttons to access each of these reflections.</p>
                <p>Thank you for stopping by, and have a nice day!</p>
            </Panel>
            <Separator/>
            <Panel className="w-full text-left" padding={10}>
                <b>// class reflection</b>
                <Separator/>
                <p>This isn't technically required for the course, but I thought it would be fun to make an overall class reflection, and maybe I can continue this tradition into future writing classes.</p>
                <p>This was a great class for my first semester, and the people were great too. The professor was also great (shoutout Dr B.) and the work wasn't too bad.</p>
                <p>The reading we had to do was challenging, but it was also pretty neat. It gave me a better understanding of rhetoric and what it really means.</p>
                <p>The main assignment was Project 2, which was a research paper that required us to look at Reddit communities to research a topic.</p>
                <p>It was a really interesting assignment, and it taught us how to code data, which is also a pretty neat tactic for handling datasets.</p>
                <p>Even though I don't really care for research, everything went great, and the class overall went very smoothly.</p>
                <p>The only thing left is this ePortfolio!</p>
            </Panel>
        </div>
    );
}