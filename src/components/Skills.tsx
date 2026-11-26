import React from 'react';

interface SkillCategory {
  name: string;
  items: string[];
}

const categories: SkillCategory[] = [
  {
    name: 'Languages',
    items: ['Java', 'Python', 'TypeScript', 'JavaScript', 'SQL (MySQL)'],
  },
  {
    name: 'Frontend',
    items: ['React', 'Redux'],
  },
  {
    name: 'Cloud',
    items: [
      'Lambda',
      'Step Functions',
      'SQS',
      'S3',
      'DynamoDB',
      'EC2',
      'ECS Fargate',
      'EventBridge',
      'OpenSearch',
      'CloudWatch',
    ],
  },
  {
    name: 'AI/LLM',
    items: [
      'Amazon Bedrock',
      'Strands Agents',
      'Prompt Engineering',
      'LLM Agent Evaluation',
    ],
  },
  {
    name: 'DevOps',
    items: ['CI/CD', 'AWS CDK', 'CloudFormation', 'Docker', 'Git', 'Linux'],
  },
  {
    name: 'Testing',
    items: [
      'IXIA (IxNetwork RESTpy)',
      'pytest',
      'JUnit',
      'Jest',
      'Integration & E2E Testing',
    ],
  },
];

export const Skills: React.FC = () => (
  <div className="whitespace-pre-wrap mt-4" style={{ lineHeight: 'normal' }}>
    <div className="mb-4">
      <span className="text-light-yellow dark:text-dark-yellow">SKILLS</span>
      {'\n  ══════════════════════════════════════════════════════'}
    </div>
    {categories.map((category, i) => (
      <div key={i} className="mb-2">
        <span className="text-light-green dark:text-dark-green">
          {'  '}
          {category.name}
        </span>
        {'\n  ──────────────────────────────────────────────────────\n'}
        {'  '}
        {category.items.join(' · ')}
      </div>
    ))}
  </div>
);

export default Skills;
