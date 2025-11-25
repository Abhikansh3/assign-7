function addTask() {
  let t = document.getElementById("title").value
  let d = document.getElementById("desc").value
  if(t=="" || d=="") return

  let box = document.createElement("div")
  box.className = "task"

  let tt = document.createElement("div")
  tt.innerText = t

  let dd = document.createElement("div")
  dd.innerText = d

  let b1 = document.createElement("button")
  b1.innerText = "Mark as Completed"

  let b2 = document.createElement("button")
  b2.innerText = "Edit"

  let b3 = document.createElement("button")
  b3.innerText = "Delete"

  b1.onclick = function() {
    if(tt.classList.contains("completed")) {
      tt.classList.remove("completed")
      dd.classList.remove("completed")
      b1.innerText = "Mark as Completed"
    } else {
      tt.classList.add("completed")
      dd.classList.add("completed")
      b1.innerText = "Mark as Incomplete"
    }
  }

  b3.onclick = function() {
    box.remove()
  }

  b2.onclick = function() {
    if(b2.innerText == "Edit") {
      let tInput = document.createElement("input")
      tInput.value = tt.innerText
      let dInput = document.createElement("input")
      dInput.value = dd.innerText
      box.replaceChild(tInput, tt)
      box.replaceChild(dInput, dd)
      tt = tInput
      dd = dInput
      b2.innerText = "Save"
    } else {
      let newT = document.createElement("div")
      newT.innerText = tt.value
      let newD = document.createElement("div")
      newD.innerText = dd.value
      box.replaceChild(newT, tt)
      box.replaceChild(newD, dd)
      tt = newT
      dd = newD
      b2.innerText = "Edit"
    }
  }

  box.appendChild(tt)
  box.appendChild(dd)
  box.appendChild(b1)
  box.appendChild(b2)
  box.appendChild(b3)

  document.getElementById("taskList").appendChild(box)

  document.getElementById("title").value = ""
  document.getElementById("desc").value = ""
}
