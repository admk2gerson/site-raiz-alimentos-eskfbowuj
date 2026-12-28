<?php
/**
 * API da Raiz Alimentos — preferidos da casa (MySQL/cPanel).
 *
 * Endpoint público:
 *   api/preferidos.php  GET  → até 3 produtos com destaque = 1, na ordem do catálogo.
 */

declare(strict_types=1);

require __DIR__ . '/_bootstrap.php';

$pdo = raiz_db();
enviarJson(raiz_buscar_produtos($pdo, true));
