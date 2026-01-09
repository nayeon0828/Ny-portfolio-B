$(function(){
    var aniW= $(window).width();
    $("#imgWrap li").width(aniW);

    if(aniW>=1024){
        $("#imgWrap li").height(aniW/2.6);
    }else{
        $("#imgWrap li").height(aniW*1.4);
    }

    $("#imgWrap").css("margin-left", -aniW);

    //밑에 동적 버튼
    var atags = "";
    for(var i=0; i<$("#dataList li").length; i++){
        atags += "<a href=''></a>";
        $(".btn").html(atags);
        $(".btn a:eq(0)").addClass("active");
    }
    var count = 0;

    //좌우애니
    function aniRoll(dir, aniW){ //dir방향성
        var aniW = $(window).width();
        $("#imgWrap").stop(true, true).animate({
            "marginLeft":dir*aniW+parseInt($("#imgWrap").css("margin-left"))

        },800,function(){
            if(dir==-1){//왼
                $("#imgWrap li:first-child").appendTo($("#imgWrap"))
            }else{//오
                $("#imgWrap li:last-child").prependTo($("#imgWrap"))
            }
            $("#imgWrap").css("margin-left", -aniW);//원래 위치
        })
    }

    function dataLoad(c, pos){//데이터 초기화하고 넣는 함수(톱니에 사진 넣는 것)
        $("#imgWrap li:"+pos+"").html($("#dataList li:eq("+c+")").html())
    }

    function btnAct(c){//버튼, 콜백함수
        $(".btnWrap a").removeClass("active");
        $(".btnWrap a:eq("+c+")").addClass("active");
    }
    
    var rollAuto = setInterval(function(){ //자동으로 롤링
        aniRoll(-1);
        if(count<$("#dataList li").length-1) count++; else count = 0;
        dataLoad(count, "last-child") //이거하니까 작동됨
        btnAct(count);
    },4000)


    $(".btnL, .btnR").click(function(){//has만약
        if($(this).hasClass("btnR")){
            aniRoll(-1);
            if(count<$("#dataList li").length-1){
                count++;
            }else(
                count0
            )
        }else{
            aniRoll(1);
            if(count>0){
                count--;
            }else{
                count=$("#dataList li").length-1;
            }
            dataLoad(count, "last-child");
        }
        btnAct(count);
        return false;
    })

    $(".btnWrap a").click(function(){
        count =$(this).index();
        btnAct(count);
        dataLoad(count, "first-child");
        aniRoll(-1);
        return false;
    })

    $(window).resize(function(){
        clearInterval(rollAuto);
        aniW = $(window).width();
        $("#imgWrap li").width(aniW);
        $("#imgWrap").css("margin-left", -aniW);
        if(aniW>=1024){
            $("#imgWrap li").height(aniW/2.6);
        }else{
            $("#imgWrap li").height(aniW*1.4);
        }

        rollAuto = setInterval(function(){ //자동으로 롤링
            aniRoll(-1, aniW);
            if(count<$("#dataList li").length-1) count++; else count = 0;
            dataLoad(count, "last-child") //이거하니까 작동됨
            btnAct(count);
        },5000)

    })


    

})