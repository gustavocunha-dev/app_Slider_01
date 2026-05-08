import { StyleSheet } from "react-native";

export const estilos = StyleSheet.create({

    area_fundo:{
        flex:1,
        backgroundColor:'#87CEEB',
        alignItems:'center',
    },

    area_cabecalho:{
        width:'100%',
        height:180,
        justifyContent:'center',
        alignItems:'center',
    },

    img_cabecalho:{
        width:100,
        height:100,
        marginBottom:10,
    },

    titulo_cabecalho:{
        fontSize:35,
        color:'darkred',
        fontWeight:'bold',
    },

    area_conteudo:{
        width:'90%',
        padding:20,
        borderRadius:10,
        marginTop:20,
    },

    texto_conteudo:{
        fontSize:24,
        marginBottom:20,
    },

    inputNome_conteudo:{
        width:'100%',
        height:50,
        borderWidth:1,
        borderRadius:10,
        marginBottom:20,
        paddingLeft:10,
        fontSize:20,
    },

    slider1:{
        width:'100%',
        height:40,
        marginBottom:20,
    },

    botao_conteudo:{
        width:120,
        height:120,
        borderRadius:100,
        backgroundColor:'darkred',
        justifyContent:'center',
        alignItems:'center',
        alignSelf:'center',
        marginTop:20,
    },

    texto_botao:{
        color:'yellow',
        fontSize:22,
        fontWeight:'bold',
        textAlign:'center',
    },

    area_rodape:{
        marginTop:20,
        alignItems:'center',
    },

    texto_rodape:{
        fontSize:20,
        color:'black',
    },

});