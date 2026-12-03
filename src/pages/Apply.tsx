import { Heading, Link, List } from "../components/Elements";

export function Apply() {
  return (
    <main className="m-auto flex max-w-7xl flex-col gap-4">
      <Heading text="Application" />
      <p>
        The workshop is open to structural biologists from any part of the world who need to develop knowledge and skills
        in macromolecular crystallography and electron cryo-microscopy (cryo-EM), particularly in using software for data processing and analysis.
      </p>
      <p>
        {/*<!-- The programme is suitable for beginners in the field as well as for experienced users who can
        gain from the opportunity to discuss problems with the experts in person. --> */}
        The workshop is mainly intended for
        PhD students and early career researchers in the structural biology field.
        Nevertheless, researchers at any career stage are welcome to apply.
      </p>
      <p>
        Please send your application to{" "}
        <Link
          href="mailto:ccp4workshop@mrclmb.ac.uk"
          text="ccp4workshop@mrclmb.ac.uk"
        />{" "}
        and include:
      </p>
      <List>
        <li>
          A <b>motivation letter</b> (PDF format), maximum of one page. Please tell us
          why you think attending will be important for your future. It is desirable to bring
          experimental data to work on during the workshop, so please also include a brief description
          of your project.
        </li>
        <li>
          An up to date <b>curriculum vitae</b> (PDF format) including education, maximum of one page. If applicable also
          include any publications, meetings or workshops attended and employment history.
        </li>
        <li>
          We ask that your supervisor or line manager sends a letter of reference from their email address to us at{" "}
          <Link href="mailto:ccp4workshop@mrclmb.ac.uk" text="ccp4workshop@mrclmb.ac.uk" />{" "}
          before the registration deadline to confirm their support for your application.
        </li>
      </List>
      <p>
        <b>The deadline is 25th January 2027</b>.
      </p>
      <p>
        Applicants will hear back from the organising committee in two weeks' time.
        We will select 30 participants who will be sent more information about the next
        steps for registration.
      </p>
      <p>
        We are committed to provide an inclusive environment for all participants. Please let us know
        if you have any specific requirements that we should be aware to assist with your participation in the workshop.
        Also, please let us know if you would be interested in the availability of on-site childcare support while attending the workshop.
      </p>
      <Heading text="Cost" />
      <p>
        <b>The participant fee is 10000 CZK</b> (approximately 400 EUR).<br />
        <i>If the fee represents a barrier for you to participate, please describe your situation in your motivation letter and we will do our best to assist.</i>
      </p>
      <p>
        The fee covers accommodation at the venue and all meals during the workshop
        (from dinner on Sunday 2nd May to breakfast on Sunday 9th May).
        You will share a room with another participant. We do not provide any travel bursaries.
      </p>
      <p>
        Payments will be requested only from the selected participants after acceptance of their application.
        It will be possible to pay by bank transfer, not by credit/debit card.
      </p>
      <p>
        Selected participants will be supported by
        the <Link href="https://ecanews.org" text="European Crystallographic Association" newTab={true} />.
      </p>
  
    </main>
  );
}