import { Link, InternalLink } from "../components/Elements";

export function Home() {
  return (
    <main className="m-auto flex max-w-7xl flex-col gap-4">
      <div>
        <h2 className="text-center text-xl font-bold">
          Nové Hrady, South Bohemia, Czechia &ndash; 2-9 May 2027
        </h2>
      </div>
      <p>
        The CCP4 Central European
        Workshop 2027 on computational structural biology will take place in{" "}
        <InternalLink to="location" text="Nové Hrady" />, South Bohemia, Czechia
        from 2nd to 9th May 2027. 
        The workshop is open to structural biologists from any part of the world
        who need to develop knowledge and skills
        in macromolecular crystallography and electron cryo-microscopy (cryo-EM),
        particularly in using software for data processing and analysis.
      </p>
      <p>
        Lectures and tutorials will be delivered by experts in the field,
        sometimes even software authors themselves!
        You will be able to work alongside world-leading scientists and
        methods developers on your own projects.
        Please see the{" "}
        <InternalLink to="programme" text="programme" /> for more details.
      </p>
      <p>
        <b>The deadline for <InternalLink to="apply" text="applications" /> is 25th January 2027. </b>
        Please see the{" "}
        <InternalLink to="apply" text="registration page" /> for more details.
      </p>
      <p>We look forward to welcoming you in Czechia this spring!</p>
      <p>
        The workshop will be based at the <InternalLink to="location"
        text="Nové Hrady Castle" /> in South Bohemia in Czechia.
      </p>
      <p>
        Website for the previous edition in 2026 is available at{" "}
        <Link
          href="https://ccp4.github.io/central-european-workshop-2026"
          text="https://ccp4.github.io/central-european-workshop-2026"
        />.
      </p>
      <div className="grid gap-4 sm:grid-cols-3">
        <img
          src={`${import.meta.env.BASE_URL}images/lecture2_crop_h600.jpg`}
          alt="Lecture theatre"
          className="mx-auto h-64 w-full rounded-lg object-cover shadow-sm"
        />
        <img
          src={`${import.meta.env.BASE_URL}images/group_photo_h600.jpg`}
          alt="Group photo"
          className="mx-auto h-64 w-full rounded-lg object-cover shadow-sm"
        />
        <img
          src={`${import.meta.env.BASE_URL}images/castle_lake_h600.jpg`}
          alt="Castle and park"
          className="mx-auto h-64 w-full rounded-lg object-cover shadow-sm"
        />
      </div>
    </main>
  );
}
