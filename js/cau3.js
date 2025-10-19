const menus = [
  {
    id: 1,
    title: "Menu 1",
    parent: 0,
  },
  {
    id: 2,
    title: "Menu 2",
    parent: 0,
  },
  {
    id: 3,
    title: "Menu 3",
    parent: 0,
  },
  {
    id: 4,
    title: "Menu 2.1",
    parent: 2,
  },
  {
    id: 5,
    title: "Menu 2.2",
    parent: 2,
  },
  {
    id: 6,
    title: "Menu 2.3",
    parent: 2,
  },
  {
    id: 7,
    title: "Menu 2.2.1",
    parent: 5,
  },
  {
    id: 8,
    title: "Menu 2.2.2",
    parent: 5,
  },
];

function getMenuTree(menus, parentId = 0) {
  return menus
    .filter((menu) => menu.parent === parentId)
    .map((menu) => {
      const children = getMenuTree(menus, menu.id);
      return children.length > 0 ? { ...menu, children } : { ...menu };
    });
}

const result = getMenuTree(menus);
console.log(result); //Sẽ hiển thị mảng nested

const renderMenu = (menuTree) => {
  let html = "<ul>";

  Object.values(menuTree).forEach((item) => {
    html += `<li>${item.title}`;

    if (item.children) {
      html += renderMenu(item.children);
    }

    html += "</li>";
  });

  html += "</ul>";
  return html;
};

const htmlStr = renderMenu(result);
document.body.innerHTML = htmlStr;
