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
                <b>// summary</b>
                <Separator/>
                <p>In this class, we had six student learning outcomes to follow:</p>
                <ul className="list-[square] pl-5">
                    <li>Contributing Knowledge</li>
                    <li>Generating Inquiry</li>
                    <li>Information Literacy</li>
                    <li>Multiple Ways Of Writing</li>
                    <li>Research Genre Production</li>
                    <li>Revision</li>
                </ul>
                <p>Throughout the semester, we had multiple activities that reinforced and met these learning outcomes.</p>
                <p>This was done through small writing activities, peer reviews, large assignments, personal journals, and QQCs.</p>
                <p>Our big assignment, Project 2, was worked on throughout the semester. Project 1 assignments were just build-ups to Project 2, being Project 2's research proposal and prototype annotated bibliography</p>
                <p>Project 2 hits every learning outcome, and along with the many other assignments done this semester, the learning outcomes have been sufficiently understood and met.</p>
                <p>Project 2 was a big research paper that focuses on the perspectives and beliefs of online communities, and mine as a CS student was centered around open-source software.</p>
                <p>This assignment helped me greatly with writing research papers, and I definitely think it and the class at large has improved my skill as a writer.</p>
                <p>My perspective hasn't changed much on writing, but I feel like it has helped me open the door a little to using research and sources better.</p>
                <p>This ePortfolio serves to show all of my reflections on how these outcomes were understood and met, including this reflection/summary of the class.</p>
                <p>For reflections on how my work has changed over my drafts and how peer reviews and feedback have helped me, the revision tab covers all of that.</p>
                <p>Overall, I feel like it was a great class, and the assignments were very fair and always directly contributed to at least one of the student learning outcomes set in the syllabus.</p>
                <p>The professor was amazing, and I made some cool friends in the class as well. For UCF students, I'd heavily recommend Dr. Bergholtz for ENC1102.</p>
            </Panel>
        </div>
    );
}