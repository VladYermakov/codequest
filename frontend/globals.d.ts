declare function loadPyodide(options?: any): Promise<any>;
declare function initSqlJs(options?: any): Promise<any>;
declare const SQL: any;

interface Window {
  loadPyodide?: typeof loadPyodide;
  MathJax?: any;
}
