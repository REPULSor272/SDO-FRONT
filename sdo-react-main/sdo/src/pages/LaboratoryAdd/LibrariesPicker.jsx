import React from "react";
import styled from "styled-components";

const Panel = styled.div`
  width: 100%;
  box-sizing: border-box;
  background-color: var(--panel, #e2edd0);
  border-radius: 10px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-family: "Montserrat", sans-serif;

  @media (max-width: 600px) {
    padding: 14px;
  }
`;

const Title = styled.p`
  margin: 0;
  font-size: 16px;
  font-weight: 500;
`;

const Hint = styled.p`
  margin: 0;
  font-size: 13px;
  line-height: 1.5;
  color: var(--muted, #555);
`;

const ErrorText = styled(Hint)`
  color: #c62828;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 10px;
`;

const Item = styled.label`
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  background-color: var(--surface, #fff);
  border-radius: 8px;
  padding: 10px 12px;
  font-size: 14px;
  cursor: pointer;
  ${({ $checked }) => $checked && "outline: 2px solid #4caf50;"}

  input {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    accent-color: #4caf50;
  }
  .name {
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .version {
    margin-left: auto;
    flex-shrink: 0;
    font-size: 12px;
    color: var(--muted, #777);
  }
`;

/**
 * Выбор библиотек, которые студенты смогут импортировать в этой лабораторной.
 *   catalog  - библиотеки, установленные в образе python-sandbox: [{ name, title, version, imports }]
 *   selected - выбранные имена (как хранятся в БД)
 *   onChange - получает новый список имён
 *   error    - текст, если каталог не удалось загрузить
 */
export default function LibrariesPicker({ catalog = [], selected = [], onChange, error = "" }) {
  const known = new Set(catalog.map((lib) => lib.name));
  const missing = selected.filter((name) => !known.has(name));

  const toggle = (name) =>
    onChange(selected.includes(name) ? selected.filter((n) => n !== name) : [...selected, name]);

  return (
    <Panel>
      <Title>Разрешённые библиотеки</Title>
      <Hint>
        Студенты смогут импортировать только отмеченные библиотеки. Стандартная библиотека Python
        (math, json, re и т.д.) доступна всегда. Если нужен собственный import библиотеки, которую
        использует другая (например, numpy внутри pandas), отметьте её отдельно.
      </Hint>

      {error && <ErrorText>{error}</ErrorText>}

      {!error && catalog.length === 0 && (
        <Hint>
          Каталог пуст. Чтобы добавить библиотеку, допишите её в python-sandbox/libs.txt и пересоберите
          образ командой docker-compose build python-sandbox.
        </Hint>
      )}

      <Grid>
        {catalog.map((lib) => (
          <Item key={lib.name} $checked={selected.includes(lib.name)}>
            <input
              type="checkbox"
              checked={selected.includes(lib.name)}
              onChange={() => toggle(lib.name)}
            />
            <span className="name">{lib.title || lib.name}</span>
            <span className="version">{lib.version}</span>
          </Item>
        ))}
        {missing.map((name) => (
          <Item key={`missing-${name}`} $checked>
            <input type="checkbox" checked onChange={() => toggle(name)} />
            <span className="name">{name}</span>
            <span className="version">нет в каталоге</span>
          </Item>
        ))}
      </Grid>
    </Panel>
  );
}
