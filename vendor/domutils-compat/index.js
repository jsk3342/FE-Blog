// domutils <= 4.0.2 의 removeSubsets() 취약점(GHSA-42h4-gpjh-8xhf) 대응.
// cheerio·css-select 5 이하는 아직 domutils 3.x API(isTag 등)를 쓰는데 4.x에서 빠졌다.
// 고쳐진 4.x를 그대로 쓰면서 빠진 함수만 채운다. cheerio가 domutils 4.x로 옮기면
// 이 폴더와 package.json의 resolutions.domutils 를 함께 지운다.
export * from 'domutils-patched';
export {
  isTag,
  isCDATA,
  isText,
  isComment,
  isDocument,
  hasChildren,
} from 'domhandler';

export function findOneChild(test, nodes) {
  return nodes.find(test);
}
