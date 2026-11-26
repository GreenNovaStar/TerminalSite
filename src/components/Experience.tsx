import React from 'react';

interface Role {
  company: string;
  title: string;
  date: string;
  location: string;
  bullets: string[];
}

const roles: Role[] = [
  {
    company: 'Amazon Leo',
    title: 'Software I&T Engineer II (SDE in Test)',
    date: 'Aug 2026 - Present',
    location: 'Northridge, CA',
    bullets: [
      'Scaling serverless test orchestration (SQS, Step Functions, Lambda) from 1 to 4 antennas',
      'Automating IXIA network testing in Python (IxNetwork RESTpy) across the full test suite',
      'Consolidated 3 redundant CI/CD pipelines into one automated CDK pipeline',
    ],
  },
  {
    company: 'Amazon Web Services',
    title: 'SDE II, AWS Transform',
    date: 'Jan 2026 - Aug 2026',
    location: 'Boston, MA',
    bullets: [
      'Built compute and cloud economics agents (Strands Agents) for VMware-to-AWS assessment',
      'Developed EC2 rightsizing with configurable region, pricing model, and licensing costs',
      'Built rubric-based evaluation gate across 60 scenarios to block regressions',
    ],
  },
  {
    company: 'Amazon Web Services',
    title: 'SDE I, AWS Transfer Family',
    date: 'Jul 2022 - Dec 2025',
    location: 'Santa Monica, CA',
    bullets: [
      'Shipped Generative Mapping (Amazon Bedrock), cutting manual EDI mapping time by 80%',
      'Designed AS2 transfer recovery, enabling removal of the 1 GB file size limit',
      'Raised AS2 send throughput from 3 to 100 TPS per connector',
      'Built the B2B Data Interchange console (React/Redux) through GA',
      'Led 5 Drummond AS2 interoperability certifications across 21 vendors',
    ],
  },
];

const SectionHeader: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <div className="mb-4">
    <span className="text-light-yellow dark:text-dark-yellow">{children}</span>
    {'\n  ══════════════════════════════════════════════════════'}
  </div>
);

const RoleEntry: React.FC<{ role: Role }> = ({ role }) => (
  <div className="mb-6">
    <div>
      {'  '}
      <span className="text-light-green dark:text-dark-green">
        {role.company}
      </span>
      {'  '}
      {role.date}
    </div>
    <div>
      {'  '}
      {role.title}
      {'  '}
      {role.location}
    </div>
    <div>{'  ──────────────────────────────────────────────────────'}</div>
    {role.bullets.map((bullet, i) => (
      <div key={i}>
        {'  • '}
        {bullet}
      </div>
    ))}
  </div>
);

export const Experience: React.FC = () => (
  <div className="whitespace-pre-wrap mt-4" style={{ lineHeight: 'normal' }}>
    <SectionHeader>EXPERIENCE</SectionHeader>
    {roles.map((role, i) => (
      <RoleEntry key={i} role={role} />
    ))}
    <SectionHeader>EDUCATION</SectionHeader>
    <div>{'  B.S. Computer Science | GPA: 3.70 | Dec 2021'}</div>
    <div>{'  California State University, Northridge'}</div>
  </div>
);

export default Experience;
