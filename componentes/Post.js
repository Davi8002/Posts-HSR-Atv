 import { View, Text, Button, StyleSheet, Image} from 'react-native';
import { useState } from 'react';

export default function Post(props) {

  const [curtir, setCurtir] = useState(false);
  const [curtida, setCurtida] = useState("🤍");
  const [favorito, setFavorito] = useState(false);
  const [favoritar, setFavoritar] = useState("⭐");
  const [compartilhamento, setCompartilhamento] = useState(0);

  function CurtirDescurtir(){
    if(curtir == false){
      setCurtir(true)
      setCurtida("❤️")
    
    }else if(curtir == true){
      setCurtir(false)
      setCurtida("🤍")
    }

  }

   function FavoritarDesfavoritar(){
    if(favorito == false){
      setFavorito(true)
      setFavoritar("🌟")
    
    }else if(favorito == true){
      setFavorito(false)
      setFavoritar("⭐")
    }

  }

  return (
    <View style={styles.card}>
 <text
 style={styles.textoAutor}
 >{props.autor}</text>
 
  <Image
            style={styles.icone}
             source= {props.icone}
           />

 <br></br>
      <Text style={styles.titulo}>
        {props.titulo}
      </Text>

    <Image
            style={styles.imagem}
             source= {props.foto}
           />

   <Text style={styles.texto}>
        {props.texto}
      </Text>

    <View style={styles.ButtonDiv}>
       <Button
        title={curtida}
        onPress={() =>  {CurtirDescurtir()} }
     
      />

        <Button
       title={`Compartilhar.   ${compartilhamento}`}
        onPress={() =>  setCompartilhamento(compartilhamento + 1) }
    
        
      />

        <Button
        title={favoritar}
        onPress={() =>  {FavoritarDesfavoritar()} }
      />

   
</View>
  
 <text
 style={styles.textoData}
 >{props.data}</text> 

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
  backgroundColor: '#fff',
  borderRadius: 12,
  padding: 15,
  margin: 10,
  maxWidth: 400,
  alignSelf: 'center',

  shadowColor: '#000',
  shadowOffset: {
    width: 0,
    height: 2,
  },
  shadowOpacity: 0.45,
  shadowRadius: 5,

  elevation: 4,
},

  titulo: {
  fontSize: 18,
  fontWeight: '600',
  color: '#222',
  marginBottom: 12,
},

    texto: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  curtir: {
    marginBottom: 10,
    fontSize: 16,
  },

    ButtonDiv: {
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    marginBottom: 10,
  },

    imagem: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 10,
    resizeMode: 'cover',
  },

  textoAutor: {
  fontSize: 14,
  fontWeight: 'bold',
  color: '#555',
},

  icone: {
    width: '8%',
    height: 30,
    borderRadius: 20,
   
    resizeMode: 'cover',
    alignSelf: "flex-end",
    position: 'absolute',
    top: 8.3,
    right: 10
  },

  textoData: {
    fontSize: 10,
    color: "#616161"
  }


}); 