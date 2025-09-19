'use client';

import { useState } from 'react';
import {
  UseFormRegister,
  FieldErrors,
  UseFormHandleSubmit,
  SubmitHandler,
} from 'react-hook-form';
import { testOracle, testSnowflake } from '@/lib/api';

// --------------------
// Types
// --------------------
type FormData = {
  oracle_username: string;
  oracle_password: string;
  oracle_dsn: string;
  snowflake_username: string;
  snowflake_password: string;
  snowflake_account_identifier: string;
  snowflake_warehouse: string;
  snowflake_role: string;
};

interface Props {
  type: 'source' | 'target';
  register: UseFormRegister<FormData>;
  handleSubmit: UseFormHandleSubmit<FormData>;
  errors: FieldErrors<FormData>;
  onCredsChange: (creds: Record<string, unknown>) => void;
  onTestSuccess: () => void;
}

// --------------------
// Component
// --------------------
export default function ConnectionForm({
  type,
  register,
  handleSubmit,
  errors,
  onCredsChange,
  onTestSuccess,
}: Props) {
  const [message, setMessage] = useState('');
  const isSource = type === 'source';
  const prefix = isSource ? 'oracle' : 'snowflake';

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    const creds = isSource
      ? {
          oracle_username: data.oracle_username,
          oracle_password: data.oracle_password,
          oracle_dsn: data.oracle_dsn,
        }
      : {
          snowflake_username: data.snowflake_username,
          snowflake_password: data.snowflake_password,
          snowflake_account_identifier: data.snowflake_account_identifier,
          snowflake_warehouse: data.snowflake_warehouse,
          snowflake_role: data.snowflake_role,
        };

    onCredsChange(creds);

    try {
      const res = isSource ? await testOracle(creds) : await testSnowflake(creds);
      setMessage(res.data.message);
      if (res.data.success) onTestSuccess();
    } catch (e: any) {
      setMessage(e?.response?.data?.detail || 'Connection failed');
    }
  };

  const unameKey = `${prefix}_username` as keyof FormData;
  const pwdKey = `${prefix}_password` as keyof FormData;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-lg bg-white p-6 shadow-md"
    >
      <h2 className="mb-4 text-xl font-semibold">
        {isSource ? 'Oracle' : 'Snowflake'} Connection
      </h2>

      <div className="space-y-4">
        {/* Username */}
        <div>
          <label className="block text-sm font-medium">Username</label>
          <input
            {...register(unameKey)}
            className="w-full rounded border p-2"
            placeholder="Username"
          />
          {errors?.[unameKey]?.message && (
            <p className="text-sm text-red-500">
              {String(errors[unameKey]?.message)}
            </p>
          )}
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium">Password</label>
          <input
            {...register(pwdKey)}
            type="password"
            className="w-full rounded border p-2"
            placeholder="Password"
          />
          {errors?.[pwdKey]?.message && (
            <p className="text-sm text-red-500">
              {String(errors[pwdKey]?.message)}
            </p>
          )}
        </div>

        {/* Extra fields */}
        {isSource ? (
          <div>
            <label className="block text-sm font-medium">DSN</label>
            <input
              {...register('oracle_dsn')}
              className="w-full rounded border p-2"
              placeholder="DSN"
            />
            {errors?.oracle_dsn?.message && (
              <p className="text-sm text-red-500">
                {String(errors.oracle_dsn.message)}
              </p>
            )}
          </div>
        ) : (
          <>
            <div>
              <label className="block text-sm font-medium">Account Identifier</label>
              <input
                {...register('snowflake_account_identifier')}
                className="w-full rounded border p-2"
                placeholder="Account Identifier"
              />
              {errors?.snowflake_account_identifier?.message && (
                <p className="text-sm text-red-500">
                  {String(errors.snowflake_account_identifier.message)}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium">Warehouse</label>
              <input
                {...register('snowflake_warehouse')}
                className="w-full rounded border p-2"
                placeholder="Warehouse"
              />
              {errors?.snowflake_warehouse?.message && (
                <p className="text-sm text-red-500">
                  {String(errors.snowflake_warehouse.message)}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium">Role</label>
              <input
                {...register('snowflake_role')}
                className="w-full rounded border p-2"
                placeholder="Role"
              />
              {errors?.snowflake_role?.message && (
                <p className="text-sm text-red-500">
                  {String(errors.snowflake_role.message)}
                </p>
              )}
            </div>
          </>
        )}

        {/* Submit */}
        <button
          type="submit"
          className="w-full rounded bg-blue-500 p-2 text-white hover:bg-blue-600"
        >
          Test Connection
        </button>

        {/* Status message */}
        {message && (
          <p
            className={`text-sm ${
              message.toLowerCase().includes('success')
                ? 'text-green-500'
                : 'text-red-500'
            }`}
          >
            {message}
          </p>
        )}
      </div>
    </form>
  );
}
