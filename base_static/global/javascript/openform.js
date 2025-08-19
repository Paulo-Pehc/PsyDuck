const form_area = document.getElementById("form-area");

const img_qst1 = document.getElementById("qst-img-1");
const img_qst2 = document.getElementById("qst-img-2");
const img_qst3 = document.getElementById("qst-img-3");

const img_qst1_area = document.getElementById("form-nav-qst1");
const img_qst2_area = document.getElementById("form-nav-qst2");
const img_qst3_area = document.getElementById("form-nav-qst3");


const new_alternativas = JSON.parse(alternativas);
const new_perguntas = JSON.parse(perguntas);

let form_element = document.createElement("section");
form_element.style.width = "80%";
form_element.style.height = "35vw";
form_element.style.backgroundColor = "white";
form_element.style.borderRadius = "1vw";
form_element.style.textAlign = "center";
form_element.style.padding = "5%";
form_element.style.boxSizing = "border-box";

let list_qst_id = [];

let contador = true;

        let form_title = document.createElement("h2");
        form_title.textContent = "Questionário";
        form_title.style.textDecoration = "underline";

                img_qst1_area.style.backgroundColor = "rgba(231, 231, 231, 1)";

                let form_qst_area = document.createElement("section");
                form_qst_area.id = "qst_area_1";
                form_qst_area.style.display = "flex";
                form_qst_area.style.flexDirection = "column";
                form_qst_area.style.alignItems = "baseline";
                form_qst_area.style.justifyContent = "baseline";
                form_qst_area.style.paddingInline = "15%";

                let form_qst_title = document.createElement("h4");

                form_qst_title.textContent = "Questão 1";
                form_qst_title.style.paddingTop = "2vw";
                form_qst_title.style.paddingBottom = "2vw";

                let random_value = Math.floor(Math.random() * new_perguntas.length);

                let new_random_value = random_value;

                let random_dic = new_perguntas[random_value];

                let form_qst = document.createElement("p");
                form_qst.textContent = random_dic.texto;
                form_qst.style.marginBottom = "1vw";
                form_qst.style.textAlign = "left";

                if(random_value == 0){
                        list_qst_id = [0, 1, 2, 3];
                }
                else if(random_value == 1){
                        list_qst_id = [4, 5, 6, 7];
                }
                else if(random_value == 2){
                        list_qst_id = [8, 9, 10, 11];
                }
                else if(random_value == 3){
                        list_qst_id = [12, 13, 14, 15];
                }
                else if(random_value == 4){
                        list_qst_id = [16, 17, 18, 19];
                }
                else if(random_value == 5){
                        list_qst_id = [20, 21, 22, 23];
                }
                else if(random_value == 6){
                        list_qst_id = [24, 25, 26, 27];
                }
                else if(random_value == 7){
                        list_qst_id = [28, 29, 30, 31];
                }
                else if(random_value == 8){
                        list_qst_id = [32, 33, 34, 35];
                }
                else if(random_value == 9){
                        list_qst_id = [36, 37, 38, 39];
                }
                else if(random_value == 10){
                        list_qst_id = [40, 41, 42, 43];
                }
                else if(random_value == 11){
                        list_qst_id = [44, 45, 46, 47];
                }
                else if(random_value == 12){
                        list_qst_id = [48, 49, 50, 51];
                }
                else if(random_value == 13){
                        list_qst_id = [52, 53, 54, 55];
                }
                else if(random_value == 14){
                        list_qst_id = [56, 57, 58, 59];
                }

                let form_answer_1_area = document.createElement("section");
                form_answer_1_area.style.marginBottom = "1vw";

                let form_answer_1 = document.createElement("input");
                form_answer_1.type = "radio";
                form_answer_1.name = "qst_1";
                form_answer_1.value = "opt_"+list_qst_id[0]+"_"+random_value;

                let label_1 = document.createElement("label");
                label_1.textContent = (new_alternativas[list_qst_id[0]]).texto;
                label_1.htmlFor = "opt_"+list_qst_id[0]+"_"+random_value;

                form_answer_1_area.appendChild(form_answer_1);
                form_answer_1_area.appendChild(label_1);

                let form_answer_2_area = document.createElement("section");
                form_answer_2_area.style.marginBottom = "1vw";

                let form_answer_2 = document.createElement("input");
                form_answer_2.type = "radio";
                form_answer_2.name = "qst_1";
                form_answer_2.value = "opt_"+list_qst_id[1]+"_"+random_value;

                let label_2 = document.createElement("label");
                label_2.textContent = (new_alternativas[list_qst_id[1]]).texto;
                label_2.htmlFor = "opt_"+list_qst_id[1]+"_"+random_value;

                form_answer_2_area.appendChild(form_answer_2);
                form_answer_2_area.appendChild(label_2);

                let form_answer_3_area = document.createElement("section");
                form_answer_3_area.style.marginBottom = "1vw";

                let form_answer_3 = document.createElement("input");
                form_answer_3.type = "radio";
                form_answer_3.name = "qst_1";
                form_answer_3.value = "opt_"+list_qst_id[2]+"_"+random_value;

                let label_3 = document.createElement("label");
                label_3.textContent = (new_alternativas[list_qst_id[2]]).texto;
                label_3.htmlFor = "opt_"+list_qst_id[2]+"_"+random_value;

                form_answer_3_area.appendChild(form_answer_3);
                form_answer_3_area.appendChild(label_3);

                let form_answer_4_area = document.createElement("section");
                form_answer_4_area.style.marginBottom = "1vw";

                let form_answer_4 = document.createElement("input");
                form_answer_4.type = "radio";
                form_answer_4.name = "qst_1";
                form_answer_4.value = "opt_"+list_qst_id[3]+"_"+random_value;

                let label_4 = document.createElement("label");
                label_4.textContent = (new_alternativas[list_qst_id[3]]).texto;
                label_4.htmlFor = "opt_"+list_qst_id[3]+"_"+random_value;

                form_answer_4_area.appendChild(form_answer_4);
                form_answer_4_area.appendChild(label_4);

                let next_bt = document.createElement("a");
                next_bt.id = "proximo_1";
                next_bt.textContent = "Próximo";
                next_bt.style.marginLeft = "auto";
                next_bt.style.marginRight = "auto";
                next_bt.style.backgroundColor = "#a6875e";
                next_bt.style.color = "white";
                next_bt.style.borderRadius = "10vw";
                next_bt.style.width = "20%";
                next_bt.style.height = "2vw";
                next_bt.style.display = "flex";
                next_bt.style.alignItems = "center";
                next_bt.style.justifyContent = "center";
                next_bt.style.marginTop = "1vw";
                next_bt.style.fontSize = "1.2vw";

                next_bt.addEventListener("mouseover", function(){
                        this.style.cursor = "pointer";
                });

                form_qst_area.appendChild(form_qst_title);
                form_qst_area.appendChild(form_qst);
                form_qst_area.appendChild(form_answer_1_area);
                form_qst_area.appendChild(form_answer_2_area);
                form_qst_area.appendChild(form_answer_3_area);
                form_qst_area.appendChild(form_answer_4_area);
                form_qst_area.appendChild(next_bt);

                form_element.appendChild(form_title);
                form_element.appendChild(form_qst_area);
                
                form_area.appendChild(form_element);

                next_bt.addEventListener("click", function(){
                        if(document.querySelector('input[name="qst_1"]:checked')){
                                question_1 = document.getElementById("qst_area_1");
                                question_1.style.display = "none";
                                createQst2();
                                img_qst1.src = img_confirma;
                        }
                        else{
                                alert("Nenhuma opção foi selecionada! Por favor escolha uma das opções para responder a pergunta");
                        }
                });
        
        function createQst2(){
                if(random_value > 12){
                        new_random_value -= 1;
                }
                else{
                        new_random_value += 1;
                }
                
                img_qst2_area.style.backgroundColor = "rgba(231, 231, 231, 1)";

                let form_qst_area = document.createElement("section");
                form_qst_area.id = "qst_area_2";
                form_qst_area.style.display = "flex";
                form_qst_area.style.flexDirection = "column";
                form_qst_area.style.alignItems = "baseline";
                form_qst_area.style.justifyContent = "baseline";
                form_qst_area.style.paddingInline = "15%";

                let form_qst_title = document.createElement("h4");

                form_qst_title.textContent = "Questão 2";
                form_qst_title.style.paddingTop = "2vw";
                form_qst_title.style.paddingBottom = "2vw";

                random_dic = new_perguntas[new_random_value];

                let form_qst = document.createElement("p");
                form_qst.textContent = random_dic.texto;
                form_qst.style.marginBottom = "1vw";

                if(new_random_value == 0){
                        list_qst_id = [0, 1, 2, 3];
                }
                else if(new_random_value == 1){
                        list_qst_id = [4, 5, 6, 7];
                }
                else if(new_random_value == 2){
                        list_qst_id = [8, 9, 10, 11];
                }
                else if(new_random_value == 3){
                        list_qst_id = [12, 13, 14, 15];
                }
                else if(new_random_value == 4){
                        list_qst_id = [16, 17, 18, 19];
                }
                else if(new_random_value == 5){
                        list_qst_id = [20, 21, 22, 23];
                }
                else if(new_random_value == 6){
                        list_qst_id = [24, 25, 26, 27];
                }
                else if(new_random_value == 7){
                        list_qst_id = [28, 29, 30, 31];
                }
                else if(new_random_value == 8){
                        list_qst_id = [32, 33, 34, 35];
                }
                else if(new_random_value == 9){
                        list_qst_id = [36, 37, 38, 39];
                }
                else if(new_random_value == 10){
                        list_qst_id = [40, 41, 42, 43];
                }
                else if(new_random_value == 11){
                        list_qst_id = [44, 45, 46, 47];
                }
                else if(new_random_value == 12){
                        list_qst_id = [48, 49, 50, 51];
                }
                else if(new_random_value == 13){
                        list_qst_id = [52, 53, 54, 55];
                }
                else if(new_random_value == 14){
                        list_qst_id = [56, 57, 58, 59];
                }

                let form_answer_1_area = document.createElement("section");
                form_answer_1_area.style.marginBottom = "1vw";

                let form_answer_1 = document.createElement("input");
                form_answer_1.type = "radio";
                form_answer_1.name = "qst_2";
                form_answer_1.value = "q2_opt_"+list_qst_id[0]+"_"+new_random_value;

                let label_1 = document.createElement("label");
                label_1.textContent = (new_alternativas[list_qst_id[0]]).texto;
                label_1.htmlFor = "q2_opt_"+list_qst_id[0]+"_"+new_random_value;

                form_answer_1_area.appendChild(form_answer_1);
                form_answer_1_area.appendChild(label_1);

                let form_answer_2_area = document.createElement("section");
                form_answer_2_area.style.marginBottom = "1vw";

                let form_answer_2 = document.createElement("input");
                form_answer_2.type = "radio";
                form_answer_2.name = "qst_2";
                form_answer_2.value = "q2_opt_"+list_qst_id[1]+"_"+new_random_value;

                let label_2 = document.createElement("label");
                label_2.textContent = (new_alternativas[list_qst_id[1]]).texto;
                label_2.htmlFor = "q2_opt_"+list_qst_id[1]+"_"+new_random_value;

                form_answer_2_area.appendChild(form_answer_2);
                form_answer_2_area.appendChild(label_2);

                let form_answer_3_area = document.createElement("section");
                form_answer_3_area.style.marginBottom = "1vw";

                let form_answer_3 = document.createElement("input");
                form_answer_3.type = "radio";
                form_answer_3.name = "qst_2";
                form_answer_3.value = "q2_opt_"+list_qst_id[2]+"_"+new_random_value;

                let label_3 = document.createElement("label");
                label_3.textContent = (new_alternativas[list_qst_id[2]]).texto;
                label_3.htmlFor = "q2_opt_"+list_qst_id[2]+"_"+new_random_value;

                form_answer_3_area.appendChild(form_answer_3);
                form_answer_3_area.appendChild(label_3);

                let form_answer_4_area = document.createElement("section");
                form_answer_4_area.style.marginBottom = "1vw";

                let form_answer_4 = document.createElement("input");
                form_answer_4.type = "radio";
                form_answer_4.name = "qst_2";
                form_answer_4.value = "q2_opt_"+list_qst_id[3]+"_"+new_random_value;

                let label_4 = document.createElement("label");
                label_4.textContent = (new_alternativas[list_qst_id[3]]).texto;
                label_4.htmlFor = "q2_opt_"+list_qst_id[3]+"_"+new_random_value;

                form_answer_4_area.appendChild(form_answer_4);
                form_answer_4_area.appendChild(label_4);

                let next_bt = document.createElement("a");
                next_bt.id = "proximo_2";
                next_bt.textContent = "Próximo";
                next_bt.style.marginLeft = "auto";
                next_bt.style.marginRight = "auto";
                next_bt.style.backgroundColor = "#a6875e";
                next_bt.style.color = "white";
                next_bt.style.borderRadius = "10vw";
                next_bt.style.width = "20%";
                next_bt.style.height = "2vw";
                next_bt.style.display = "flex";
                next_bt.style.alignItems = "center";
                next_bt.style.justifyContent = "center";
                next_bt.style.marginTop = "1.2vw";

                next_bt.addEventListener("mouseover", function(){
                        this.style.cursor = "pointer";
                });

                form_qst_area.appendChild(form_qst_title);
                form_qst_area.appendChild(form_qst);
                form_qst_area.appendChild(form_answer_1_area);
                form_qst_area.appendChild(form_answer_2_area);
                form_qst_area.appendChild(form_answer_3_area);
                form_qst_area.appendChild(form_answer_4_area);
                form_qst_area.appendChild(next_bt);

                form_element.appendChild(form_title);
                form_element.appendChild(form_qst_area);
                
                form_area.appendChild(form_element);

                next_bt.addEventListener("click", function(){
                        if(document.querySelector('input[name="qst_2"]:checked')){
                                question_2 = document.getElementById("qst_area_2");
                                question_2.style.display = "none";
                                createQst3();
                                img_qst2.src = img_confirma;
                        }
                        else{
                                alert("Nenhuma opção foi selecionada! Por favor escolha uma das opções para responder a pergunta");
                        }
                });
        }
        function createQst3(){
                if(random_value > 12){
                        new_random_value -= 1;
                }
                else{
                        new_random_value += 1;
                }

                img_qst3_area.style.backgroundColor = "rgba(231, 231, 231, 1)";

                let form_qst_area = document.createElement("section");
                form_qst_area.id = "qst_area_3";
                form_qst_area.style.display = "flex";
                form_qst_area.style.flexDirection = "column";
                form_qst_area.style.alignItems = "baseline";
                form_qst_area.style.justifyContent = "baseline";
                form_qst_area.style.paddingInline = "15%";

                let form_qst_title = document.createElement("h4");

                form_qst_title.textContent = "Questão 3";
                form_qst_title.style.paddingTop = "2vw";
                form_qst_title.style.paddingBottom = "2vw";

                random_dic = new_perguntas[new_random_value];

                let form_qst = document.createElement("p");
                form_qst.textContent = random_dic.texto;
                form_qst.style.marginBottom = "1vw";

                if(new_random_value == 0){
                        list_qst_id = [0, 1, 2, 3];
                }
                else if(new_random_value == 1){
                        list_qst_id = [4, 5, 6, 7];
                }
                else if(new_random_value == 2){
                        list_qst_id = [8, 9, 10, 11];
                }
                else if(new_random_value == 3){
                        list_qst_id = [12, 13, 14, 15];
                }
                else if(new_random_value == 4){
                        list_qst_id = [16, 17, 18, 19];
                }
                else if(new_random_value == 5){
                        list_qst_id = [20, 21, 22, 23];
                }
                else if(new_random_value == 6){
                        list_qst_id = [24, 25, 26, 27];
                }
                else if(new_random_value == 7){
                        list_qst_id = [28, 29, 30, 31];
                }
                else if(new_random_value == 8){
                        list_qst_id = [32, 33, 34, 35];
                }
                else if(new_random_value == 9){
                        list_qst_id = [36, 37, 38, 39];
                }
                else if(new_random_value == 10){
                        list_qst_id = [40, 41, 42, 43];
                }
                else if(new_random_value == 11){
                        list_qst_id = [44, 45, 46, 47];
                }
                else if(new_random_value == 12){
                        list_qst_id = [48, 49, 50, 51];
                }
                else if(new_random_value == 13){
                        list_qst_id = [52, 53, 54, 55];
                }
                else if(new_random_value == 14){
                        list_qst_id = [56, 57, 58, 59];
                }

                let form_answer_1_area = document.createElement("section");
                form_answer_1_area.style.marginBottom = "1vw";

                let form_answer_1 = document.createElement("input");
                form_answer_1.type = "radio";
                form_answer_1.name = "qst_3";
                form_answer_1.value = "q3_opt_"+list_qst_id[0]+"_"+new_random_value;

                let label_1 = document.createElement("label");
                label_1.textContent = (new_alternativas[list_qst_id[0]]).texto;
                label_1.htmlFor = "q3_opt_"+list_qst_id[0]+"_"+new_random_value;

                form_answer_1_area.appendChild(form_answer_1);
                form_answer_1_area.appendChild(label_1);

                let form_answer_2_area = document.createElement("section");
                form_answer_2_area.style.marginBottom = "1vw";

                let form_answer_2 = document.createElement("input");
                form_answer_2.type = "radio";
                form_answer_2.name = "qst_3";
                form_answer_2.value = "q3_opt_"+list_qst_id[1]+"_"+new_random_value;

                let label_2 = document.createElement("label");
                label_2.textContent = (new_alternativas[list_qst_id[1]]).texto;
                label_2.htmlFor = "q3_opt_"+list_qst_id[1]+"_"+new_random_value;

                form_answer_2_area.appendChild(form_answer_2);
                form_answer_2_area.appendChild(label_2);

                let form_answer_3_area = document.createElement("section");
                form_answer_3_area.style.marginBottom = "1vw";

                let form_answer_3 = document.createElement("input");
                form_answer_3.type = "radio";
                form_answer_3.name = "qst_3";
                form_answer_3.value = "q3_opt_"+list_qst_id[2]+"_"+new_random_value;

                let label_3 = document.createElement("label");
                label_3.textContent = (new_alternativas[list_qst_id[2]]).texto;
                label_3.htmlFor = "q3_opt_"+list_qst_id[2]+"_"+new_random_value;

                form_answer_3_area.appendChild(form_answer_3);
                form_answer_3_area.appendChild(label_3);

                let form_answer_4_area = document.createElement("section");
                form_answer_4_area.style.marginBottom = "1vw";

                let form_answer_4 = document.createElement("input");
                form_answer_4.type = "radio";
                form_answer_4.name = "qst_3";
                form_answer_4.value = "q3_opt_"+list_qst_id[3]+"_"+new_random_value;

                let label_4 = document.createElement("label");
                label_4.textContent = (new_alternativas[list_qst_id[3]]).texto;
                label_4.htmlFor = "q3_opt_"+list_qst_id[3]+"_"+new_random_value;

                form_answer_4_area.appendChild(form_answer_4);
                form_answer_4_area.appendChild(label_4);

                let envia_bt = document.createElement("input");
                envia_bt.id = "envia_form";
                envia_bt.value = "Enviar";
                envia_bt.type = "button";
                envia_bt.style.marginLeft = "auto";
                envia_bt.style.marginRight = "auto";
                envia_bt.style.backgroundColor = "#7fbb7dff";
                envia_bt.style.color = "white";
                envia_bt.style.borderRadius = "10vw";
                envia_bt.style.width = "20%";
                envia_bt.style.height = "2vw";
                envia_bt.style.display = "flex";
                envia_bt.style.alignItems = "center";
                envia_bt.style.justifyContent = "center";
                envia_bt.style.marginTop = "1vw";
                envia_bt.style.border = "none";
                envia_bt.style.fontSize = "1.2vw";

                envia_bt.addEventListener("mouseover", function(){
                        this.style.cursor = "pointer";
                });

                form_qst_area.appendChild(form_qst_title);
                form_qst_area.appendChild(form_qst);
                form_qst_area.appendChild(form_answer_1_area);
                form_qst_area.appendChild(form_answer_2_area);
                form_qst_area.appendChild(form_answer_3_area);
                form_qst_area.appendChild(form_answer_4_area);
                form_qst_area.appendChild(envia_bt);

                form_element.appendChild(form_title);
                form_element.appendChild(form_qst_area);
                
                form_area.appendChild(form_element);

                envia_bt.addEventListener("click", function(event){
                        event.preventDefault();

                        if(document.querySelector('input[name="qst_3"]:checked')){
                                img_qst1.src = img_confirma;
                                document.getElementById("main-form").submit();
                                alert(`Respostas enviadas com sucesso! 
                                        
                                        Obrigado por compartilhar suas respostas.

                                        Elas são muito importantes para que possamos cuidar de você e do nosso ambiente de trabalho. Lembre-se: Você não está sozinho(a). Caso sinta necessidade de conversar, a equipe de psicologia está à disposição!"`);
                        }
                        else{
                                alert("Nenhuma opção foi selecionada! Por favor escolha uma das opções para responder a pergunta");
                        }
                });
        }