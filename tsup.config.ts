// tsup.config.ts
import { defineConfig } from 'tsup';

export default defineConfig({
  // Arquivo de entrada da aplicação
  entry: ['src/server.ts'],

  // Formato de saída: CommonJS (como Node.js espera)
  format: 'cjs',

  // Pasta de saída
  outDir: 'dist',

  // Limpa a pasta `dist` antes de cada build
  clean: true,

  // Desativa divisão de código (não necessário para aplicações)
  splitting: false,

  // Gera sourcemaps para facilitar o debug
  sourcemap: true,

  // Habilita a cópia de arquivos estáticos
  publicDir: 'data',

  // Gera arquivos de declaração (.d.ts) para tipos
  dts: true,

  // Executa após um build bem-sucedido (opcional)
  onSuccess: async () => {
    console.log('✅ Build concluído com sucesso!');
    console.log('➡️  Rode: npm run exec:dist para iniciar a versão compilada');
  },
});