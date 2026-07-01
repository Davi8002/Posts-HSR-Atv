import { View, StyleSheet, ScrollView, FlatList } from 'react-native';

import Post from './componentes/Post';

import RobinSundayMother from "./pngs/robinSundayMother.jpeg";
import RobinSundayPiano from "./pngs/robinSundayPiano.png";
import Sunday from "./pngs/sunday.jpeg";
import CharmonyDoveFly from "./pngs/charmonyDoveFly.png";
import CharmonyDove from "./pngs/charmonyDove.jpg";
import RobinIcon from "./pngs/robinIcon.png";
import Sparkle from "./pngs/sparkle.jpeg";
import SundayIcon from "./pngs/sundayIcon.jpeg";
import SundayNotas from "./pngs/sundayNotas.jpg";
import RobinChild from "./pngs/robinChild.png";
import RobinSinger from "./pngs/robinSinger.jpeg";
import SundayRoom from "./pngs/sundayRoom.png";
import SundayAura from "./pngs/sundayAura.jpeg";
import SundayBoss from "./pngs/sundayBoss.jpeg";
import SundayBack from "./pngs/sundayBack.jpeg";
import SundayFall from "./pngs/sundayFall.png";
import SundayRobinHug from "./pngs/sundayRobinHug.png";
import RobinSundayChildSinger from "./pngs/robinSundayChildSinger.png";
import RobinDreamOver from "./pngs/robinDreamOver.jpg";
import SundayExpress from "./pngs/sundayExpress.png";
import TrailblazerEtc from "./pngs/trailblazerEtc.jpg";
import TrailblazerIcon from "./pngs/trailblazerIcon.jpg";
import SeteDeMarcoIcon from "./pngs/seteDeMarcoIcon.jpg";
import ExpressoMarco from "./pngs/expressoMarco.jpg";


export default function App() {
  return (
    <View style={styles.container}>
<ScrollView style={styles.ScrollContainer}>

     <Post 
      autor = "@Robin"
      icone = {RobinIcon}
      titulo="Para meu querido irmão" 
      texto="Eu sei que está doendo. Também dói para mim. Mas não precisamos carregar essa tristeza sozinhos. Enquanto estivermos juntos, nenhuma tempestade será forte o bastante para nos derrubar. Tenho certeza de que ela acreditava nisso também." 
      foto = {RobinSundayMother}
      data = "12 Anos atrás"
      />

      <Post 
      autor = "@Sunday"
      icone = {SundayIcon}
      titulo="Nossa promessa" 
      texto="Hoje conversamos sobre o futuro enquanto praticávamos. Robin disse que queria cantar para levar felicidade às pessoas. Eu disse que queria ajudá-las para que nunca mais precisassem sofrer. No fim, percebemos que desejávamos a mesma coisa. Talvez, se continuarmos juntos, possamos fazer o mundo sorrir um pouco mais." 
      foto = {RobinSundayPiano}
      data = "10 Anos atrás"
      />

       <Post 
      autor = "@Sunday"
      icone = {SundayIcon}
      titulo="Encontrei um Charmony Dove machucado" 
      texto="Hoje encontramos um Charmony Dove ferido. Robin insiste que pássaros devem voar livres, mas eu não consigo concordar. Ele é pequeno, frágil e mal consegue ficar de pé. Se o soltarmos agora, pode não sobreviver. Talvez uma gaiola não seja liberdade... mas eu quero que ele viva."
      foto = {CharmonyDove}
      data = "6 Anos atrás"
      />
      <Post 
      autor = "@Robin"
      icone = {RobinIcon}
      titulo="Pássaros deveriam estar voando livres no céu" 
      texto="Sunday disse que quer protegê-lo. Eu também. Mas não acredito que viver e ser livre sejam coisas opostas. Mesmo que seja pequeno, sequer tenha todas as suas penas e nem saiba cantar... ele não veio ao mundo para ficar preso em uma gaiola. Enquanto houver vontade de voar, ainda existe uma chance de alcançar o céu."
      foto = {CharmonyDove}
      data = "5 Anos atrás"
      />

      <Post 
      autor = "@Robin"
      icone = {RobinIcon}
      titulo="Quando suas asas estiverem prontas"
      texto="Sunday e eu finalmente chegamos a um acordo. Vamos cuidar dele juntos até que possa voar por conta própria. Não importa se ele escolher permanecer perto de nós ou partir para o céu. O que importa é que a escolha seja dele."
      foto = {CharmonyDoveFly}
      data = "5 Anos atrás"
      />

       <Post 
      autor = "@Sunday"
      icone = {SundayIcon}
      titulo="Talvez alguns pássaros nunca aprendam a voar" 
      texto="Depois de 137 tentativas, o Charmony Dove caiu e quebrou as asas. Ele parecia estar sofrendo, mas não consegui salvá-lo... Por quê? Por que tudo acabou assim? " 
      foto = {SundayNotas}
      data = "5 Anos atrás"
      />

      <Post 
      autor = "@Robin"
      icone = {RobinIcon}
      titulo="Eu ainda acredito" 
       texto="O Charmony Dove... Eu sei. Também fiquei triste quando aconteceu. Mas, mesmo agora, não consigo acreditar que teria sido melhor mantê-lo preso para sempre. Talvez ele nunca tenha alcançado o céu que procurava. Talvez tenha caído antes do que deveria. Ainda assim, acredito que vale a pena tentar. Porque a alegria de abrir as asas, mesmo por um instante, vale mais do que passar a vida inteira olhando para o céu através das grades de uma gaiola."
      foto = {RobinChild}
      data = "5 Anos atrás"
      />
  
    <Post 
      autor = "@Sunday"
      icone = {SundayIcon}
      titulo="Bem, não se esqueça disso... nem todo mundo realmente tem um futuro" 
      texto="No final, nem todo pássaro conseguirá voar... As pessoas se agarram à ilusão de que todos podem alcançar o céu porque raramente testemunham aqueles que caem. Elas fecham os olhos para os esquecidos, para os que sofrem e para os que nunca tiveram uma chance. Por isso, eu serei aquele que trará um futuro melhor para todos: um Doce Sonho sem dor, onde os justos serão consolados e os pecadores julgados.
" 
      foto = {SundayRoom}
      data = "2 Anos atrás"
      />

      <Post 
      autor = "@Robin"
      icone = {RobinIcon}
      titulo="O motivo pelo qual eu canto" 
      texto="Depois do show, uma menina veio me dizer que minhas músicas a ajudaram durante um momento difícil. Acho que nunca vou me acostumar com isso. Quando comecei a cantar, só queria compartilhar aquilo que sentia com os outros. Mas, se minhas canções puderem trazer conforto a alguém, se eu puder impedir que um único coração se parta, então todo o esforço terá valido a pena."
      foto = {RobinSinger}
      data = "2 Anos atrás"
      />

 <Post 
      autor = "@Sunday"
      icone = {SundayIcon}
      titulo="A voz dela" 
      texto="Quando éramos crianças, Robin dizia que queria cantar para levar felicidade às pessoas. Eu dizia que faria tudo ao meu alcance para ajudá-la a alcançar esse sonho. Hoje, ao ouvir milhares de pessoas cantando junto dela, percebo que sua voz alcançou muito mais do que palcos e plateias. Ela alcançou corações."
      foto = {RobinSundayChildSinger}
      data = "1 Ano atrás"
      />

       <Post 
      autor = "@Sunday"
      icone = {SundayIcon}
      titulo="Porque a vida adormece?" 
      texto="Porque a realidade é cruel. Porque os sonhos oferecem aquilo que o mundo se recusa a dar. As pessoas adormecem em busca de conforto, de felicidade, de um amanhã melhor. E eu lhes darei esse amanhã... mesmo que precisem permanecer adormecidas para alcançá-lo." 
      foto = {SundayBack}
      data = "5 Meses atrás"
      />


 <Post 
      autor = "@Desbravador_Super_Aura"
      icone = {TrailblazerIcon}
      titulo="Expresso Astral chega emmm Penacony!!" 
      texto=" Finalmente chegamos a Penacony para tirar férias. Tenho certeza de que nada de absurdo vai acontecer. Absolutamente nada. Desta vez não vou me envolver em conspirações, guerras, aeons ou problemas intergalácticos."
      foto = {TrailblazerEtc}
      data = "15 Dias atrás"
      />

      <Post 
      autor = "@Jornalista_Penaconiana_Nada_Suspeita_Heh"
      icone = {Sparkle}
      titulo="Sunday é visto em Penacony farmando Aura" 
      texto="Hehehehehehhhehehehehehhe muehehehhehe" 
      foto = {Sunday}
      data = "14 Dias atrás"
    />

        <Post 
      autor = "@Sunday"
      icone = {SundayIcon}
      titulo="Todos finalmente terão um futuro" 
      texto="Ninguém mais precisará sofrer. Ninguém mais precisará cair. Dentro do Doce Sonho, os fortes não esmagarão os fracos e aqueles abandonados pela realidade poderão finalmente descansar. O paraíso está quase completo." 
      foto = {SundayAura}
      data = "12 Dias atrás"
      />
      

      <Post 
      autor = "@Sunday"
      icone = {SundayIcon}
      titulo="Eu carregarei o peso de todos os seus sonhos" 
      texto="Por eras, a humanidade caminhou em direção ao sofrimento acreditando que aquilo era liberdade. Agora esse ciclo chegará ao fim. Dentro do Doce Sonho, não haverá lágrimas, despedidas ou arrependimentos. Eu carregarei esse fardo sozinho para que todos possam descansar. Enquanto eu permanecer, o paraíso jamais ruirá." 
      foto = {SundayBoss}
      data = "9 Dias atrás"
      />

    <Post 
      autor = "@Sunday"
      icone = {SundayIcon}
      titulo="Neste Doce Sonho, apenas eu permaneço" 
      texto="Todos escolheram despertar. Todos escolheram partir. O paraíso que construí foi rejeitado por aqueles que desejei proteger. Agora, neste vasto sonho, apenas eu permaneço. E pela primeira vez... não sei se fui eu quem compreendeu o significado dos sonhos."
      foto = {SundayRobinHug}
      data = "7 Dias atrás"
      />


      <Post 
      autor = "@Sunday"
      icone = {SundayIcon}
      titulo="Porque a vida adormece?" 
      texto="Passei anos acreditando que a queda era a prova de que voar nunca valia a pena. Hoje penso diferente. Talvez o valor de abrir as asas não esteja em alcançar o céu, mas em ter a coragem de tentar, mesmo sabendo dos riscos.
  Porque, algum dia, despertaremos dos nossos sonhos.
" 
      foto = {SundayFall}
      data = "3 Dias atrás"
      />

      <Post 
      autor = "@Robin"
      icone = {RobinIcon}
      titulo="Irmão, o sonho acabou" 
      texto="Você não precisa mais carregar tudo sozinho. O sonho acabou, mas isso não significa que tudo terminou. Ainda existem pessoas esperando por você. Ainda existem lugares para conhecer, canções para ouvir e caminhos para seguir. Desta vez, não caminhe sozinho."
      foto = {RobinDreamOver}
      data = "1 Dia atrás"
      />


      <Post 
      autor = "@7DeMarço_Kawaii"
      icone = {SeteDeMarcoIcon}
      titulo="Inacreditável" 
      texto="Eu vim pra Penacony tirar férias. Férias! Tirar foto, passear, comprar um monte de coisa inútil e voltar feliz pro Expresso. Em vez disso, quase morri umas cinco vezes, fiquei presa em um monte de confusão e agora estamos indo embora. E sabem qual é a pior parte? EU NÃO COMPREI NADA. Nem um chaveiro. Nem a roupa do PomPom. Nem aquelas lembrancinhas superfaturadas que ninguém precisa. AHHHH pelo menos eu encontrei aquela cantora famosa chamada Robin e peguei um autógrafo ela é um doceee."
      foto = {ExpressoMarco}
      data = "12 Horas atrás"
      />


       <Post 
      autor = "@Sunday"
      icone = {SundayIcon}
      titulo="Uma nova jornada junto ao Expresso" 
      texto="Quando eu era criança, acreditava que o futuro era algo que precisava ser protegido. Mais tarde, passei a acreditar que ele precisava ser controlado. Hoje, não acredito em nenhuma das duas coisas. O futuro pertence àqueles que têm coragem de avançar em direção a ele. E desta vez, pretendo descobrir o que existe além do horizonte com meus próprios olhos."
      foto = {SundayExpress}
      data = "5 Horas atrás"
      />
      
  
       


    </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,

  },

   ScrollContainer: {
    paddingHorizontal: 16,
  
  },
});