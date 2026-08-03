function showCategory(type){

let html="";

if(type==="acc"){
html=`
<div class="product">
<h3>🎮 ACC LV5</h3>
<p>Giá: 4.000đ</p>
<button>MUA NGAY</button>
</div>

<div class="product">
<h3>🎮 ACC LV20</h3>
<p>Giá: 20.000đ</p>
<button>MUA NGAY</button>
</div>
`;
}

if(type==="vip"){
html=`
<div class="product">
<h3>👑 ACC VIP</h3>
<p>Giá: 50.000đ</p>
<button>MUA NGAY</button>
</div>
`;
}

if(type==="rank"){
html=`
<div class="product">
<h3>🏆 ACC Rank Cao</h3>
<p>Giá: 100.000đ</p>
<button>MUA NGAY</button>
</div>
`;
}

document.getElementById("products").innerHTML=html;

}

showCategory("acc");
