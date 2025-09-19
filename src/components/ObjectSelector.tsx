'use client';

import { useState, useEffect } from 'react';
import { getObjects, extractDDL, analyze, migrate } from '@/lib/api';

interface Props {
  schema: string;
  setSchema: (schema: string) => void;
  objectType: string;
  setObjectType: (type: string) => void;
  objects: string[];
  setObjects: (objects: string[]) => void;
  progLanguage: string;
  setProgLanguage: (lang: string) => void;
  oracleCreds: any;
  snowflakeCreds: any;
  mode: 'analyze' | 'migrate';
  setDdl: (ddl: string[]) => void;
  setReport: (report: { csv_data: string; summary: any; report: any[] }) => void;
}

export default function ObjectSelector({
  schema,
  setSchema,
  objectType,
  setObjectType,
  objects,
  setObjects,
  progLanguage,
  setProgLanguage,
  oracleCreds,
  snowflakeCreds,
  mode,
  setDdl,
  setReport,
}: Props) {
  const [availableObjects, setAvailableObjects] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch objects when schema/objectType changes
  useEffect(() => {
    const fetchObjects = async () => {
      if (!schema) return;
      setLoading(true);
      setError('');

      try {
        const res = await getObjects({
          schema,
          object_type: objectType,
          oracle_creds: oracleCreds,
        });
        const list = Array.isArray(res?.data?.objects) ? res.data.objects : [];
        setAvailableObjects(['Select All', ...list]);
      } catch (e: any) {
        setError(e?.response?.data?.detail || 'Failed to fetch objects');
      } finally {
        setLoading(false);
      }
    };

    fetchObjects();
  }, [schema, objectType, oracleCreds]);

  // Submit handler
  const handleSubmit = async () => {
    setLoading(true);
    setError('');

    try {
      const selected = objects.includes('Select All')
        ? availableObjects.filter((o) => o !== 'Select All')
        : objects;

      const ddlRes = await extractDDL({
        schema,
        objects: selected,
        object_type: objectType,
        oracle_creds: oracleCreds,
      });

      const ddlList = Array.isArray(ddlRes?.data?.ddl) ? ddlRes.data.ddl : [];
      setDdl(ddlList);

      const body = {
        source: 'ORACLE',
        target: 'SNOWFLAKE',
        object_type: objectType,
        ddl: ddlList,
        schema,
        objects: selected,
        prog_language: progLanguage,
        target_creds: snowflakeCreds,
      };

      const res = mode === 'analyze' ? await analyze(body) : await migrate(body);
      setReport(res.data);
    } catch (e: any) {
      setError(e?.response?.data?.detail || `Failed to ${mode}`);
        } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Schema Name */}
      <div>
        <label className="block text-sm font-medium">Schema Name</label>
        <input
          value={schema}
          onChange={(e) => setSchema(e.target.value.toUpperCase())}
          className="w-full rounded border p-2"
          placeholder="Enter Schema Name"
        />
      </div>

      {/* Object Type */}
      <div>
        <label className="block text-sm font-medium">Database Object</label>
        <select
          value={objectType}
          onChange={(e) => setObjectType(e.target.value)}
          className="w-full rounded border p-2"
        >
          <option value="SCHEMA(Tables only)">SCHEMA (Tables only)</option>
          <option value="TABLE">TABLE</option>
          <option value="VIEW">VIEW</option>
          <option value="FUNCTION">FUNCTION</option>
          <option value="PROCEDURE">PROCEDURE</option>
        </select>
      </div>

      {/* Programming Language (only for functions/procedures) */}
      {(objectType === 'FUNCTION' || objectType === 'PROCEDURE') && (
        <div>
          <label className="block text-sm font-medium">Programming Language</label>
          <select
            value={progLanguage}
            onChange={(e) => setProgLanguage(e.target.value)}
            className="w-full rounded border p-2"
          >
            {objectType === 'FUNCTION' ? (
              <>
                <option value="SQL">SQL</option>
                <option value="Javascript">Javascript</option>
                <option value="Python">Python</option>
                <option value="Java">Java</option>
                <option value="Scala">Scala</option>
              </>
            ) : (
              <>
                <option value="Snowflake Scripting(SQL)">
                  Snowflake Scripting (SQL)
                </option>
                <option value="Javascript">Javascript</option>
                <option value="Python">Python</option>
                <option value="Java">Java</option>
                <option value="Scala">Scala</option>
              </>
            )}
          </select>
        </div>
      )}

      {/* Object Selection */}
      {objectType !== 'SCHEMA(Tables only)' && (
        <div>
          <label className="block text-sm font-medium">Select Objects</label>
          <select
            multiple
            value={objects}
            onChange={(e) =>
              setObjects(Array.from(e.target.selectedOptions, (option) => option.value))
            }
            className="w-full rounded border p-2"
          >
            {availableObjects.map((obj) => (
              <option key={obj} value={obj}>
                {obj}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Submit */}
      <button
        onClick={handleSubmit}
        disabled={
          loading ||
          !schema ||
          (objectType !== 'SCHEMA(Tables only)' && objects.length === 0)
        }
        className="w-full rounded bg-blue-500 p-2 text-white hover:bg-blue-600 disabled:bg-gray-400"
      >
        {loading ? 'Processing...' : 'Submit'}
      </button>

      {/* Error */}
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
}
