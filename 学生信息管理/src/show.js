import { educationMap, subjectMap, genderMap } from './reflect.js';
const form = document.getElementById('personalInfoForm');
const submitBtn = document.getElementById('submitInfo');
const modal = new bootstrap.Modal(document.getElementById('infoFormModal'));
// 问题：前后端没有交互
// 1.发送请求，获取数据，渲染页面函数：
async function showStu() {
  // 1.获取数据渲染页面
  await axios({
    url: 'http://localhost:3000/result',
  }).then(res => {
    console.log(res.data);

    let data = res.data
    const tbody = document.querySelector('#stuTbody')
    const str = data.map(e => {
      return `
    <tr>
      <td data-id="${e.id}">${e.id}</td>
      <td data-id="${e.id}">${e.stuname}</td>
      <td data-id="${e.id}">${e.age}</td>
      <td data-id="${e.id}">${e.sub}</td>
      <td data-id="${e.id}">${e.academic}</td>
      <td data-id="${e.id}">
      <button class="delete" data-id="${e.id}">删除</button>
      <button class="edit" data-id="${e.id}">编辑</button>
      </td>
    </tr>
    `
    }).join('')
    tbody.innerHTML = str
    // 为动态生成的按钮绑定事件（使用事件委托）

  })

}
// 页面加载完成后再执行
document.addEventListener('DOMContentLoaded', () => {
  showStu();
});

// 2.添加学生数据函数:
async function postMes() {
  const stuname = document.querySelector('#stuName').value.trim()
  const age = parseInt(document.querySelector('#stuAge').value.trim(), 10)//转换为数字
  const sub = document.querySelector('#stuSub').value.trim()
  const academic = document.querySelector('#stuAcademic').value
  const gender = document.querySelector('#stuGender').value.trim()
  // 前端验证
  if (!stuname || isNaN(age) || !sub || !academic || !gender) {
    alert('请填写完整且有效的信息');
    return;
  }
  await axios({
    url: 'http://localhost:3000/result',
    method: 'post',
    data: {
      stuname,
      age,
      sub,
      academic,
      gender
    }
  }).then(res => {
    // 重置表单
    document.querySelector('#stuName').value = '';
    document.querySelector('#stuAge').value = '';
    document.querySelector('#stuSub').value = '';
    document.querySelector('#stuAcademic').value = '';
    document.querySelector('#stuGender').value = ''
    showStu()
  }).catch(err => {
    console.log(err);

  })
}
// 2.2点击添加发送请求：
document.querySelector('#addStu').addEventListener('click', postMes)

//4.0编辑提交学生信息函数：
async function editpostMes(id) {
  const stuname = document.querySelector('#fullname').value.trim()
  const age = parseInt(document.querySelector('#age').value.trim(), 10)//转换为数字
  const subElement = document.querySelector('#subject')
  const sub = subElement.selectedOptions[0].textContent;

  const selectElement = document.querySelector('#education');
  const academic = selectElement.selectedOptions[0].textContent;
  const genderRadio = document.querySelector('input[name="gender"]:checked');
  const radioId = genderRadio.id;
  // 3. 通过 id 找到对应的 label
  const gender = document.querySelector(`label[for="${radioId}"]`).textContent;
  // 前端验证
  if (!stuname || isNaN(age) || !sub || !academic || !gender) {
    alert('请填写完整且有效的信息');
    return;
  }
  await axios({
    url: `http://localhost:3000/result/${id}`,
    method: 'put',
    data: {
      stuname,
      age,
      sub,
      academic,
      gender
    }
  }).then(res => {
    // 重置表单
    showStu()
    modal.hide()
    document.querySelector('#fullname').value = '';
    document.querySelector('#age').value = '';
    document.querySelector('#stuSub').value = '';
    document.querySelector('#education').value = '';
    document.querySelector('input[name="gender"]:checked') = ''
  }).catch(err => {
    console.log(err);

  })
}
// TODO:编辑问题：点击提交时。会重复刷新成空白，提示你需要填入有效信息？
// 4.1点击编辑事件：
const tbody = document.querySelector('#stuTbody')
tbody.addEventListener('click', async function (e) {
  if (e.target.classList.contains('edit')) {
    const id = e.target.getAttribute('data-id');
    // 事先拿到该表行的数据：
    // 找到目标行：
    const row = e.target.closest('tr');
    // console.log(e.target);

    console.log(row);
    if (!row) {
      console.log('获取目标行存在问题');
      return
    }
    if (row) {
      // 初始化编辑弹框的数据对象：
      const rowData = {};
      // 获取所有td单元格内容
      const tdContent = row.querySelectorAll('td:not(:last-child)');
      tdContent.forEach((e, index) => {
        // index 代表当前单元格的位置序号（从 0 开始）
        // 根据位置确定映射字段名：
        const fields = ['id', 'stuname', 'age', 'sub', 'academic'];
        if (fields[index]) {
          rowData[fields[index]] = e.textContent;
          // e.textContent 获取单元格内显示的文本内容
        }
      })
      // 4.1.0 弹出的编辑框中要写入对应学生的原来添加的数据：
      const { stuname, age, sub, academic } = rowData
      document.querySelector('#fullname').value = stuname;
      document.querySelector('#age').value = age;
      try {
        const res = await axios.get(`http://localhost:3000/result/${id}`)
        console.log(res.data);
        const { gender, academic, sub } = res.data;

        // 4.1.1 从服务器获取性别数据：
        if (res.data && res.data.gender) {
          const genderValue = genderMap[gender]
          const genderRadio = document.querySelector(`input[name="gender"][value="${genderValue}"]`)
          if (genderValue) {
            genderRadio.checked = true;
          }
        } else {
          console.log('未找到性别数据');
        }
        // 4.1.2学历：
        const educationSelect = document.querySelector('#education');
        // 通过映射对象，将中文转换为对应的英文 value
        const academicValue = educationMap[academic];
        if (academicValue) {
          educationSelect.value = academicValue;
        }
        else {
          console.warn(`警告：在学历映射表中未找到 '${academic}' 的对应值。`);
          // 可以在这里设置一个默认值或清空选择
          educationSelect.value = "";
        }
        // 4.1.3 学科：
        const subjectSelect = document.querySelector('#subject');
        const subValue = subjectMap[sub];
        if (subValue) {
          subjectSelect.value = subValue;
        }
        else {
          console.warn(`警告：在学历映射表中未找到 '${sub}' 的对应值。`);
          subjectSelect.value = "";
        }
      }
      catch (error) {
        console.log('获取性别数据失败:', error);
      }

      modal.show()

    };

    // 4.2点击取消，隐藏模态框:
    document.querySelector('.btn-secondary').addEventListener('click', function () {
      modal.hide()
    })
    // 4.3点击提交上传学生信息，并重新渲染页面：
    submitBtn.addEventListener('click', function () {
      editpostMes(id)
    })

    // 4.4当用户不做任何编辑时，直接点击X按钮关闭模态框：
    document.querySelector('.btn-close').addEventListener('click', function () {
      modal.hide()
    })

  }
});

// 5.0删除学生信息函数：
async function deleteStu(id) {
  try {
    await axios.delete(`http://localhost:3000/result/${id}`);
    showStu();
  }
  catch (error) {
    console.log(error);
  }
}
// 5.1点击删除学生信息：
tbody.addEventListener('click', function (e) {
  if (e.target.classList.contains('delete')) {
    // 5.1.0当用户点击删除按钮时给用户提示：您确定删除该学生信息么
    alert("您确定要删除该学生内容吗？")
    // 5.2当用户点击取消时，不做删除
    document.querySelector('.btn-secondary').addEventListener('click', function () {
      modal.hide()
    })
    // 5.3服务器删除该学生信息
    // 5.3.1当用户点击确定时，删除并重新渲染页面
    const id = e.target.getAttribute('data-id');
    submitBtn.addEventListener('click', function () {
      deleteStu(id)
    })
  }
});
