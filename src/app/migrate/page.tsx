'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import ConnectionForm from '@/components/ConnectionForm';
import ObjectSelector from '@/components/ObjectSelector';
import ReportDownloader from '@/components/ReportDownloader';

const formSchema = z.object({
  oracle_username: z.string().min(1, 'Oracle username is required'),
  oracle_password: z.string().min(1, 'Oracle password is required'),
  oracle_dsn: z.string().min(1, 'Oracle DSN is required'),
  snowflake_username: z.string().min(1, 'Snowflake username is required'),
  snowflake_password: z.string().min(1, 'Snowflake password is required'),
  snowflake_account_identifier: z.string().min(1, 'Snowflake account identifier is required'),
  snowflake_warehouse: z.string().min(1, 'Snowflake warehouse is required'),
  snowflake_role: z.string().min(1, 'Snowflake role is required'),
});

type FormData = z.infer<typeof formSchema>;

export default function MigratePage() {
  const [connections, setConnections] = useState({ source: false, target: false });
  const [mode, setMode] = useState<'analyze' | 'migrate' | null>(null);
  const [schemaName, setSchemaName] = useState('');
  const [objectType, setObjectType] = useState('TABLE');
  const [objects, setObjects] = useState<string[]>([]);
  const [ddl, setDdl] = useState<string[]>([]);
  const [progLanguage, setProgLanguage] = useState('');
  const [report, setReport] = useState<{ csv_data: string; summary: any; report: any[] } | null>(null);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
  });

  const [creds, setCreds] = useState({ oracle: {}, snowflake: {} });

  return (
    <div className="container mx-auto p-4">
      {!connections.source || !connections.target ? (
        <div>
          <h2 className="mb-6 text-center text-2xl font-semibold text-gray-700">
            Step 1 — Connect Your Databases
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <ConnectionForm
              type="source"
              register={register}
              handleSubmit={handleSubmit}
              errors={errors}
              onCredsChange={(c) => setCreds((prev) => ({ ...prev, oracle: c }))}
              onTestSuccess={() => setConnections((prev) => ({ ...prev, source: true }))}
            />
            <ConnectionForm
              type="target"
              register={register}
              handleSubmit={handleSubmit}
              errors={errors}
              onCredsChange={(c) => setCreds((prev) => ({ ...prev, snowflake: c }))}
              onTestSuccess={() => setConnections((prev) => ({ ...prev, target: true }))}
            />
          </div>
        </div>
      ) : !mode ? (
        <div className="mt-10 text-center">
          <h2 className="mb-4 text-2xl font-semibold text-gray-700">
            Step 2 — Choose Your Operation
          </h2>
          <p className="mb-6 text-gray-600">
            Select whether you want to analyze schema compatibility or proceed directly with migration.
          </p>
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => setMode('analyze')}
              className="rounded bg-green-500 px-6 py-2 text-white hover:bg-green-600"
            >
              ANALYZE
            </button>
            <button
              onClick={() => setMode('migrate')}
              className="rounded bg-blue-500 px-6 py-2 text-white hover:bg-blue-600"
            >
              MIGRATE
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-10 rounded-lg bg-white p-6 shadow-md">
          <h2 className="mb-4 text-2xl font-semibold text-gray-700">
            Step 3 — {mode === 'analyze' ? 'Analyze Schema' : 'Migrate Data'}
          </h2>
          <ObjectSelector
            schema={schemaName}
            setSchema={setSchemaName}
            objectType={objectType}
            setObjectType={setObjectType}
            objects={objects}
            setObjects={setObjects}
            progLanguage={progLanguage}
            setProgLanguage={setProgLanguage}
            oracleCreds={creds.oracle}
            snowflakeCreds={creds.snowflake}
            mode={mode}
            setDdl={setDdl}
            setReport={setReport}
          />
          {report && <ReportDownloader report={report} mode={mode} />}
        </div>
      )}
    </div>
  );
}
