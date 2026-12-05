import { useEffect, useRef } from "react";
import { societyMemberGroups } from "../data/societyMembersData";

export default function SocietyMembersPage({ active }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (active && sectionRef.current) {
      sectionRef.current.scrollTop = 0;
    }
  }, [active]);

  return (
    <section
      ref={sectionRef}
      id="society-members"
      className={`navigation-section app-page${active ? " active" : ""}`}
    >
      <div className="society-members-heading">
        <p className="section-label">THE PEOPLE BEHIND THE EVENT</p>
        <h2>SOCIETY MEMBERS</h2>
      </div>

      <div className="society-members-container">
        {societyMemberGroups.map((group) => (
          <div
            key={group.title}
            className={`contact-group${
              group.groupClass ? ` ${group.groupClass}` : ""
            }`}
          >
            <h2>{group.title}</h2>

            <div className={`contact-grid ${group.gridClass}`}>
              {group.members.map((member) => {
                const imgElement = (
                  <img
                    className={member.imgClass}
                    src={member.image}
                    alt={member.alt}
                  />
                );

                return (
                  <div
                    key={member.name}
                    className={`contact-card${
                      group.cardClass ? ` ${group.cardClass}` : ""
                    }`}
                  >
                    {member.frameClass ? (
                      <div className={member.frameClass}>{imgElement}</div>
                    ) : (
                      imgElement
                    )}
                    <h3>{member.name}</h3>
                    <p>{member.role}</p>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
