#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import process from 'node:process';

const MAX_BUFFER = 10 * 1024 * 1024;

const result = spawnSync('prettier', ['--list-different', '.'], {
    encoding: 'utf8',
    maxBuffer: MAX_BUFFER,
    shell: true,
});

if (result.error) {
    console.error('Не удалось запустить Prettier:', result.error.message);
    process.exit(1);
}

const files = result.stdout
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

if (result.status === 0 && files.length === 0) {
    console.log('✔ Все файлы соответствуют стилю Prettier.');
    process.exit(0);
}

if (files.length > 0) {
    console.error(`\n✖ Найдены файлы, не соответствующие стилю Prettier (${files.length}):\n`);
    for (const file of files) {
        console.error(`  - ${file}`);
    }
    console.error('\nЗапустите `npm run format`, чтобы исправить форматирование автоматически.\n');
    process.exit(1);
}

if (result.stderr) {
    console.error(result.stderr.trim());
}

console.error('Не удалось проверить форматирование: Prettier завершился с ошибкой.');
process.exit(result.status ?? 1);
