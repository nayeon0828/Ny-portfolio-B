$(function(){
    var num = 0;
    $("#kind_in span:eq("+num+")").html(num+1);
    $("#kind_in span:eq("+num+1+")").html($("#kindSlide li.kind_item").length);
    //gal콜백함수 만들어주세요(선언적함수)
    function gal(c){
        $("#kind_container").stop().animate({
            "marginLeft":c*-500
        },800,function(){
        $("#kind_in span:eq(0)").html(c+1);
        })
    }
    $("#kind_leftBtn, #kind_rightBtn").click(function(){
        if($(this).attr("id")=="kind_rightBtn"){
        if(num<$("#kindSlide li.kind_item").length-1) num++;
        }else{
            if(num>0) num--
        }
        gal(num)
    })
})