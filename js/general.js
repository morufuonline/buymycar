<!--
if (self!=top)
{
top.location.href=self.location.href;
}

var loading_selected_notification = "<option value=\"\">Loading...</option>";

$(document).ready(function(){
	
$(".only-no").keyup(function(){
var this_val = this.value;
if(isNaN(this_val)){
this.value = this_val.replace(/[^0-9.]/gi, "");
}	
}).change(function(){
var this_val = this.value;
if(isNaN(this_val)){
this.value = this_val.replace(/[^0-9.]/gi, "");
}	
});

///////////////////////////////
$( ".general-form" ).on( "submit", function(e) {
e.preventDefault();  
var formdata = new FormData(this);
var page_url = $(this).attr("action");
var page_result = $(this).attr("id");
$.ajax({
url: page_url,
type: "POST",
data: formdata,
mimeTypes:"multipart/form-data",
contentType: false,
cache: false,
processData: false,
success: function(data){
$("." + page_result).html(data);
},error: function(){
alert("Error occured!");
}
});

});

///////////////////////////////
$("body").find( ".general-form2" ).on( "submit", function(e) {
e.preventDefault();  
var formdata = new FormData(this);
var page_url = $(this).attr("action");
var page_result = $(this).attr("id");
var this_name = $(this).attr("name");
var this_lang = $(this).attr("lang");
var this_title = $(this).attr("title");

document.getElementById(this_name).style.display = "none";
document.getElementById(this_lang).style.display = "block";
$.ajax({
url: page_url,
type: "POST",
data: formdata,
mimeTypes:"multipart/form-data",
contentType: false,
cache: false,
processData: false,
success: function(data){
document.getElementById(this_lang).style.display = "none";
document.getElementById(this_name).style.display = "block";
if(this_title == "add"){
$("." + page_result).append(data);
}else if(this_title == "edit"){
$("." + page_result).html(data);
}
},error: function(){
alert("Error occured!");
document.getElementById(this_lang).style.display = "none";
document.getElementById(this_name).style.display = "block";
}
});

});
////////////////////////////////

$("input:checkbox:not(.sel-group)").change(function () {
var checked_class = $(this).attr("class");
var  det_unchecked = $("input:checkbox."+checked_class+":not(:checked)").length;
var  det_unchecked_all = $("input:checkbox:not(:checked)").length;

if(det_unchecked > 0){
$("input:checkbox#"+checked_class).prop("checked", false);
}else if(det_unchecked == 0 && det_unchecked_all == 1){
$("input:checkbox#"+checked_class).prop("checked", true);
}else{
$("input:checkbox#"+checked_class).prop("checked", true);
}
});

$("input.sel-group").change(function(){
var group_id = $(this).attr("id");
$("input:checkbox."+group_id).prop("checked", $(this).prop("checked"));
var  det_unchecked_all = $("input:checkbox:not(:checked)").length;
});

///////////////////////////////////////////
$("#ufile").change(function(){
$(".img-form").submit();
});

/////////////////////////////////

$(".list-style-sell li").click(function(){
var parent_id = $(this).parent("label").parent("ul").attr("id");
$("ul#"+parent_id + " li.active").removeClass("active");
$(this).addClass("active");
});
//////////////////////////////////

$( ".gen-date" ).datepicker({
dateFormat: "yy-mm-dd",
changeMonth: true,
changeYear: true,
yearRange: "1901:2100"
});
////////////////////////////////////////

$(".js-example-basic-single").select2();
///////////////////////////////////////////

});

function gen_load(url, par, val, result, loading_data){
document.getElementById(result).innerHTML = loading_data;
if(val != ""){
$.post(url, {parameter : par, parameter_value : val}, function(data){ document.getElementById(result).innerHTML = data; })
.error(function() { 
alert("An error occured!");
document.getElementById(result).innerHTML = "";
 });	
}
}

function delete_file(url, par, val, del_loader, del_result){

document.getElementById(del_loader).style.display = "block";

if(val != ""){
$.post(url, {parameter : par, parameter_value : val}, function(data){ 
if(data == 1){
document.getElementById(del_result).outerHTML = "";
}
 }).error(function() { 
alert("An error occured!");
document.getElementById(del_loader).style.display = "none";
 });	
}
}

function my_confirm(conf_title,conf_text,conf_link){
swal({
  title: conf_title,
  text: conf_text,
  type: "warning",
  showCancelButton: true,
  confirmButtonColor: "#DD6B55",
  confirmButtonText: "Yes",
  closeOnConfirm: false
},
function(isConfirm){
  if (isConfirm) {
location.href = conf_link;
  } else {
return false;
  }
});
}

//-->