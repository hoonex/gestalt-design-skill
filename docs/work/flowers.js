// Cut-paper flowers. Each pickup gets a matching illustration on the slip.
function flowers(kind) {
  function repeat(n, draw) {
    return Array.from({length:n}, (_,i)=>draw(i*360/n,i)).join('');
  }
  const petal = (color, shape) => '<path fill="'+color+'" d="'+shape+'"/>';
  const turn = (a, shape) => '<g transform="rotate('+a+')">'+shape+'</g>';
  function flower(x,y,scale,angle,variant) {
    let shape;
    if (variant === 'tulip') {
      shape = petal('#ff7856','M0 22Q-37 20-24-30L-8-16 0-34 14-16 26-29Q31 19 0 22Z')+
        petal('#e93223','M0 22Q-24 15-25-20Q-9-17 1-4Q9-24 26-29Q29 20 0 22Z')+
        petal('#bb2432','M3 5Q14 -7 21-20Q22 4 3 5Z');
    } else if (variant === 'rose') {
      shape = repeat(6,a=>turn(a,petal('#f47e98','M-15 0Q-36-31-8-32Q17-38 16-8L4 6Z')))+
        repeat(5,a=>turn(a,petal('#e93f68','M-10 0Q-34-20-4-22Q17-28 22-2L0 6Z')))+
        petal('#ff93a3','M-12-9 Q12-23 17-2Q-1-6-11 13Q-17 7-12-9Z')+
        petal('#9b1b4f','M-5-9Q10-12 7 0Q-2 1-7 8Q-12-1-5-9Z');
    } else {
      const [outer,inner,center] = ({
        daisy:['#ffcf30','#ffdb50','#693a14'],
        cosmos:['#d4b2fb','#b086e5','#ffad1f'],
        gerbera:['#ff7243','#ff4b27','#572600']
      })[variant];
      const n = variant==='cosmos' ? 9 : 15;
      shape = repeat(n,(a,i)=>turn(a,petal(i%2?inner:outer,
        variant==='cosmos' ? 'M0 0 Q-26-38 -8-32L-4-36L0-32L5-35Q22-33 0 0Z' :
        'M-3 0C-18 -42 10 -46 5 -19L2 0Z')))+
        '<circle r="11" fill="'+center+'"/>'+repeat(8,a=>turn(a,'<circle cy="-7" r="1.5" fill="#f7d354"/>'));
    }
    return '<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+scale+')">'+shape+'</g>';
  }
  const leaves = ['#184f30','#508a47','#2d7240','#63903a'];
  const foliage = [-62,-39,-21,-6,16,37,58].map((angle,i)=>
    '<g transform="translate(150 188) rotate('+angle+')">'+
      petal(leaves[i%4], 'M0 28Q-18-22 -6-127Q-4-144 9-158Q21-87 0 28Z')+
      petal(leaves[(i+1)%4], 'M0-28Q-26-32-38-74Q-7-67 0-28Z')+
    '</g>').join('');
  const stems = [[54,100,-32,.91],[94,58,-21,1],[154,45,7,1.12],[223,73,19,1],[248,112,42,.85],[146,112,-7,1.15],[93,132,-16,.9],[200,135,20,.9]];
  return foliage + stems.map(([x,y,a,s]) =>
    '<path d="M'+x+' '+y+' Q'+(x*.56+66)+' 140 156 239" fill="none" stroke="#31733d" stroke-width="4"/>'+
    flower(x,y,s,a,kind)).join('')+
    petal('#8bb759','M148 188Q100 184 42 147Q92 145 148 188ZM150 185Q185 152 260 151Q197 183 150 185Z')+
    '<path fill="none" stroke="#2455bc" stroke-width="7" d="M152 190C126 154 74 174 103 193Q123 202 152 190C180 153 221 182 190 193Q170 201 152 190Q126 210 105 226M151 190Q185 202 194 225"/>';
}
