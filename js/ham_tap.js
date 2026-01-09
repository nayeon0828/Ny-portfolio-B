$(function(){
    $("#menuWrap").click(function(){
        $("#subWrap").animate({left:0});
    })

    $("#ham_out").click(function(){
        $(".subMArea").slideUp();
        $(this).parent("#subWrap").animate({left:"-100%"});
    })

    $(".subMArea").hide();
    $(".subM_mainMTitle a").click(function(){
        $(this).parent().find(".subMArea").slideToggle("normal");
        $(this).parent().siblings().find(".subMArea").slideUp("normal");
    })

    $("#belbtn").click(function(){
        $("#bel_subWrap").addClass("bel_in");
    })

    $("#bel_out").click(function(){
        $(this).parent("#bel_subWrap").removeClass("bel_in");
    })

})