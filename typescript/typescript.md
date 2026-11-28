Para instalar o typescript globalmente na máquina:

```bash
    cd typescript/
    npm i -g typescript
```
---

Para gerar o package.json:
```bash
    npm init --y
```
---

Instalar o TS como dependência de desenvolvimento no projeto:
```bash
    npm i -d typescript
```
---

aaa:
```bash
    npm i -d ts-node-dev
```
---

Inicializar o TS no projeto e gerar o tsconfig.json:
```bash
    npx tsc --init
```

---
Transpilar um arquivo .ts para o formato .js (opcional):
```bash
    npx tsc --ignoreConfig 01_init.ts
```
