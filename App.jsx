import layla from './assets/image/layla.webp' 
import nana from './assets/image/nana.jpg'
import zilong from './assets/image/zilong.jpg'
import lunox from './assets/image/lunox.jpg'
import alucard from './assets/image/alucard.jpg'
import masha from './assets/image/masha.jpg'

function App () {
    const hero = [
        {name : 'layla', image : layla},
        {name : 'nana', image : nana},
        {name : 'zilong', image : zilong},  
        {name : 'lunox', image : lunox},
        {name : 'alucard', image : alucard},
        {name : 'masha', image : masha},
    ];
    return (
        <>
        <h1 style={{textAlign:'center', color:'#1B3C53'}}>Daftar Hero Mobile Legends</h1>
        <hr />
        <div 
            style ={{
                display:'grid',
                gridTemplateColumns:'repeat(3, 1fr)',
                gap:'20px',
                justifyContent:'center',
                marginTop:'20px',
                padding:'20px',
                backgroundColor:'#E6F0FA',
                borderRadius:'10px'
            }}
        >
            {hero.map ((hero) => (
                <div 
                    key={hero.name} 
                    style ={{
                        border:'1px solid #1B3C53', 
                        padding:'10px', 
                        borderRadius:'10px', 
                        textAlign:'center',
                        backgroundColor:'white',
                        boxShadow:'0 4px 10px rgba(0,0,0,0.1)',
                        width:'150px',
                    }}
                >
                    <img 
                        src ={hero.image} 
                        alt ={hero.name} 
                        style ={{width:'100px', borderRadius:'10px'}} 
                    />
                    <h3 style = {{marginTop:'8px', color: '#1B3C53'}}>{hero.name}</h3>
                </div>
            ))}
        </div>
        </>
    );
}

export default App;
