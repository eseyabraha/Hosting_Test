import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { Command } from 'lucide-react';

export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === "build" ? "/heatin-up-dashboard/" : "/",
}));


