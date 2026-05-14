import React, { useState } from 'react';

import ForgeReconciler, {
  Text,
  Lozenge,
  Badge,
  Button,
  DynamicTable,
  Stack,
  Inline,
} from '@forge/react';

const issues = [
  {
    key: 'PROJ-1',
    summary: 'Login page bug',
    status: 'Open',
    priority: 'High',
    assignee: 'John',
    type: 'Bug',
  },
  {
    key: 'PROJ-2',
    summary: 'Create dashboard UI',
    status: 'Done',
    priority: 'Medium',
    assignee: 'Anna',
    type: 'Task',
  },
  {
    key: 'PROJ-3',
    summary: 'Fix API error',
    status: 'Open',
    priority: 'High',
    assignee: 'Mike',
    type: 'Bug',
  },
  {
    key: 'PROJ-4',
    summary: 'Update profile page',
    status: 'In Progress',
    priority: 'Low',
    assignee: 'Lisa',
    type: 'Task',
  },
];

const App = () => {
  const [filter, setFilter] = useState('All');

  // FILTER LOGIC
  const filteredIssues = issues.filter((issue) => {
    if (filter === 'Open') {
      return issue.status === 'Open';
    }

    if (filter === 'Bugs') {
      return issue.type === 'Bug';
    }

    return true;
  });

  // TABLE HEADER
  const head = {
    cells: [
      {
        key: 'key',
        content: 'Key',
        isSortable: true,
      },
      {
        key: 'summary',
        content: 'Summary',
      },
      {
        key: 'status',
        content: 'Status',
      },
      {
        key: 'priority',
        content: 'Priority',
      },
      {
        key: 'assignee',
        content: 'Assignee',
      },
    ],
  };

  // TABLE ROWS
  const rows = filteredIssues.map((issue, index) => ({
    key: index.toString(),
    cells: [
      {
        key: issue.key,
        content: issue.key,
      },
      {
        content: issue.summary,
      },
      {
        content: (
          <Lozenge
            appearance={
              issue.status === 'Open'
                ? 'removed'
                : issue.status === 'Done'
                ? 'success'
                : 'inprogress'
            }
          >
            {issue.status}
          </Lozenge>
        ),
      },
      {
        content: (
          <Badge appearance="important">
            {issue.priority}
          </Badge>
        ),
      },
      {
        content: issue.assignee,
      },
    ],
  }));

  return (
    <Stack space="space.300">
      <Text>Issue Table With Filters</Text>

      {/* FILTER BUTTONS */}
      <Inline space="space.100">
        <Button
          appearance={filter === 'All' ? 'primary' : 'default'}
          onClick={() => setFilter('All')}
        >
          All
        </Button>

        <Button
          appearance={filter === 'Open' ? 'primary' : 'default'}
          onClick={() => setFilter('Open')}
        >
          Open
        </Button>

        <Button
          appearance={filter === 'Bugs' ? 'primary' : 'default'}
          onClick={() => setFilter('Bugs')}
        >
          Bugs
        </Button>
      </Inline>

      {/* DYNAMIC TABLE */}
      <DynamicTable
        head={head}
        rows={rows}
        rowsPerPage={10}
        defaultPage={1}
      />
    </Stack>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);