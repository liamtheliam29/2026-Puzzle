import React from "react";

/**
 * Base serialize & deserialize functions, used to save user data as strings in localstorage.
 */
const SERIALIZE = JSON.stringify;
const DESERIALIZE = JSON.parse;

/**
 * A react hook to save data in and load data from a Browser's local storage.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const storedValue = React.useMemo(() => localStorage.getItem(key), [key]);
  const [serializedValue, setSerializedValue] = React.useState<string>(
    storedValue === null ? SERIALIZE(initialValue) : storedValue,
  );
  const value = React.useMemo(
    () => DESERIALIZE(serializedValue),
    [serializedValue],
  );

  React.useEffect(() => {
    localStorage.setItem(key, SERIALIZE(value));
  }, [key, value]);

  const setValue = React.useCallback(
    (newValue: T) => setSerializedValue(SERIALIZE(newValue)),
    [setSerializedValue],
  );

  return [value, setValue];
}
