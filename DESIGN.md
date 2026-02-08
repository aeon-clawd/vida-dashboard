# Vida Dashboard - Decisiones de Diseño

## 🎯 Concepto
Un dashboard personal interactivo que consolida los aspectos más importantes de la vida de Joaquín en una sola vista. No es solo una herramienta — es un recordatorio visual de lo que importa.

## 🤔 Por Qué Este Proyecto

Joaquín tiene muchos intereses y proyectos en paralelo (trading, noticias, crossfit, tecnología). Pero sus prioridades reales son:
1. Paula y el bebé que viene en agosto
2. Lily
3. Su desarrollo profesional y personal

Este dashboard le pone TODO delante: el countdown del bebé junto a sus inversiones, las noticias junto a sus próximos eventos. La idea es que cada vez que lo abra, recuerde que su vida es más que código y mercados.

## 🏗️ Decisiones Técnicas

### Stack
- **Frontend:** HTML + CSS + JavaScript vanilla (sin frameworks)
- **Razón:** MVP rápido, sin dependencias, funciona en cualquier navegador
- **Estilo:** Dark theme, glassmorphism, responsive
- **Datos:** APIs públicas + datos estáticos configurables

### Módulos del Dashboard
1. **Baby Countdown** 👶 - Countdown en tiempo real hasta agosto 2026, con semanas de embarazo actuales
2. **Portfolio Tracker** 📈 - Visualización de inversiones con datos de mercado en vivo
3. **News Feed** 📰 - Resumen de noticias en áreas de interés (geopolítica, economía, ciencia)
4. **Weather Widget** 🌤️ - Clima actual en su zona (España)
5. **Quick Notes** 📝 - Área para notas rápidas del día
6. **Motivational Section** 💫 - Cita o recordatorio del legacy/trascendencia

### Datos de Trading
- Yahoo Finance API (gratuita) para cotizaciones en tiempo real
- Posiciones hardcodeadas inicialmente (se pueden actualizar)

### Responsive
- Desktop: grid de 3 columnas
- Tablet: 2 columnas
- Móvil: 1 columna (stack vertical)

## 📋 MVP Scope
- [ ] Landing con todos los módulos visibles
- [ ] Baby countdown funcional con semanas exactas
- [ ] Portfolio con cotizaciones en tiempo real
- [ ] Widget de clima
- [ ] Noticias de última hora
- [ ] Dark theme atractivo
- [ ] Responsive design
- [ ] Deployable como archivo estático (abrir index.html)

## 🔮 Próximos Pasos (Post-MVP)
- Integración con AimHarder (WOD del día)
- Calendario de Google integrado
- Alertas de precio para inversiones
- Sección de Lily (fotos, vet appointments)
- Backend para persistencia de notas
- PWA para instalar en móvil
