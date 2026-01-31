/**
 * ============================================================
 * CONFIGURACIÓN DE COMMITLINT - TEMPLATE REUTILIZABLE
 * ============================================================
 * 
 * Formato requerido para los commits:
 * tipo(contexto): mensaje #numero-issue
 * 
 * Ejemplo válido: feat(auth): agregar login con google #123
 * 
 * ============================================================
 * PERSONALIZACIÓN:
 * ============================================================
 * 
 * 1. AGREGAR NUEVOS TIPOS:
 *    Modifica el array en 'type-enum'
 * 
 * 2. HACER CONTEXTO OPCIONAL:
 *    Cambia 'scope-empty': [2, 'never'] a [0, 'never']
 * 
 * 3. HACER ISSUE OPCIONAL:
 *    Comenta la línea 'issue-reference': [2, 'always']
 * 
 * 4. CAMBIAR FORMATO DE ISSUE:
 *    Modifica el regex en el plugin 'issue-reference'
 *    - GitHub: /#\d+/
 *    - Jira: /[A-Z]+-\d+/
 *    - GitLab: /#\d+|!\d+/
 * 
 * ============================================================
 */

module.exports = {
  extends: ['@commitlint/config-conventional'],
  
  // Plugin personalizado para validar el número de issue
  plugins: [
    {
      rules: {
        'issue-reference': ({ raw }) => {
          // ========================================
          // PATRONES DE ISSUE DISPONIBLES:
          // ========================================
          // GitHub/GitLab: /#\d+/           -> #123
          // Jira:          /[A-Z]+-\d+/     -> PROJ-123
          // Azure DevOps:  /AB#\d+/         -> AB#123
          // Múltiples:     /#\d+|[A-Z]+-\d+/ -> #123 o PROJ-123
          // ========================================
          
          const issuePattern = /#\d+/;  // <- Cambiar aquí si necesitas otro formato
          const hasIssueReference = issuePattern.test(raw);
          
          return [
            hasIssueReference,
            'El mensaje del commit DEBE incluir una referencia al issue (ejemplo: #123)'
          ];
        }
      }
    }
  ],
  
  rules: {
    // ============================================================
    // TIPO DE COMMIT (obligatorio)
    // ============================================================
    'type-empty': [2, 'never'],  // No puede estar vacío
    'type-enum': [
      2,  // 2 = error, 1 = warning, 0 = deshabilitado
      'always',
      [
        'feat',     // ✨ Nueva funcionalidad
        'fix',      // 🐛 Corrección de errores
        'docs',     // 📚 Documentación
        'style',    // 💄 Formato (no afecta código)
        'refactor', // ♻️  Refactorización
        'perf',     // ⚡ Mejoras de rendimiento
        'test',     // 🧪 Tests
        'build',    // 📦 Sistema de build
        'ci',       // 👷 Integración continua
        'chore',    // 🔧 Mantenimiento
        'revert'    // ⏪ Revertir cambios
        // Agrega más tipos aquí si los necesitas:
        // 'hotfix',
        // 'release',
        // 'wip',
      ]
    ],
    'type-case': [2, 'always', 'lower-case'],  // Solo minúsculas
    
    // ============================================================
    // CONTEXTO/SCOPE (obligatorio por defecto)
    // ============================================================
    // Cambia [2, 'never'] a [0, 'never'] para hacerlo opcional
    'scope-empty': [2, 'never'],
    'scope-case': [2, 'always', 'lower-case'],
    
    // ============================================================
    // SUBJECT/DESCRIPCIÓN
    // ============================================================
    'subject-empty': [2, 'never'],
    'subject-case': [2, 'always', 'lower-case'],
    'subject-full-stop': [2, 'never', '.'],  // Sin punto al final
    
    // ============================================================
    // REFERENCIA AL ISSUE (obligatorio por defecto)
    // ============================================================
    // Comenta esta línea para hacer el issue opcional
    //'issue-reference': [2, 'always'],
    
    // ============================================================
    // LONGITUD MÁXIMA DEL HEADER
    // ============================================================
    'header-max-length': [2, 'always', 100]
  }
};
