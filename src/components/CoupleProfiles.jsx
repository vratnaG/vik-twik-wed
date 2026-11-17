import { couple } from "../data/wedding.js";
import { Photo } from "./Photo.jsx";

export function PersonProfile({ person }) {
  return (
    <article className="person-card" id={person.id}>
      <p className="eyebrow">{person.role}</p>
      <h3>{person.name}</h3>
      <Photo src={person.portrait} alt={`${person.name}, portrait`} className="portrait" />
      <h4>Family portrait</h4>
      <Photo
        src={person.familyPhoto}
        alt={`${person.name} with family`}
        className="family-photo"
      />
      <div className="family-details">
        <h4>Family members</h4>
        <dl>
          {Object.entries(person.familyDetails).map(([relationship, name]) => (
            <div className="family-member" key={relationship}>
              <dt>{relationship}</dt>
              <dd>{name}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}

export function CoupleProfiles({ people = couple }) {
  const title = people.length === 2
    ? "The bride & groom"
    : `Meet ${people[0]?.name ?? "the couple"}`;

  return (
    <section className="profiles" aria-labelledby="profiles-title">
      <div className="section-heading">
        <p className="eyebrow">Meet the couple</p>
        <h2 id="profiles-title">{title}</h2>
      </div>
      <div className="profile-grid">
        {people.map((person) => <PersonProfile key={person.id} person={person} />)}
      </div>
    </section>
  );
}

export function PersonPage({ person }) {
  return (
    <section className="profiles person-page" aria-labelledby={`${person.id}-title`}>
      <div className="section-heading">
        <p className="eyebrow">{person.role}</p>
        <h2 id={`${person.id}-title`}>{person.name} &amp; family</h2>
      </div>
      <div className="profile-grid">
        <PersonProfile person={person} />
      </div>
    </section>
  );
}
