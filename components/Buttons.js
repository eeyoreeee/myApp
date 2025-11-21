import{ Button,View } from 'react-native';
function Buttons ({title1,title2,handler}){


    return (
 <View style={{flexDirection:"row" , gap:10}}>
        <Button title= {title1} onPress={()=>handler("Vous avez accepter")} />
        <Button title= {title2} onPress={()=>handler("Vous avez refuser")}/>
      </View>

    );
}
export default Buttons;