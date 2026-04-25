/*
   FILE: 90-utils.js
   ROLE: Small generic helper functions.
   STATUS: STABLE
   DEPENDS_ON: none
   PROVIDES: createElement
   PUBLIC_OPTIONAL: no
*/

// FUNC: createElement
// PURPOSE: Creates a DOM element with simple property assignment.
function createElement(tagName, options = {}) {
   const node = document.createElement(tagName);

   if (options.id) {
      node.id = options.id;
   }

   if (options.className) {
      node.className = options.className;
   }

   if (typeof options.textContent === 'string') {
      node.textContent = options.textContent;
   }

   return node;
}
