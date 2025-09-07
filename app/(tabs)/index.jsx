import {View, Text, StyleSheet, Dimensions, Image, ScrollView} from 'react-native';
import {LinearGradient} from "expo-linear-gradient";
import {SafeAreaView}  from 'react-native-safe-area-context';
const width=Dimensions.get('window').width;
const cardWidth=(width-42)/2

export default function Tab() {
    const borderRadius = 10;
    return (
        <SafeAreaView style={{flex:1}} edges={['top','left','right']} >
        <ScrollView style={{flex:1}} contentContainerStyle={{flexGrow:1, paddingBottom: 20}} showsVerticalScrollIndicator={false}>
            <View style={[styles.container,{borderRadius: borderRadius}]}>

                <Text style={styles.headerText}>Colors</Text>

                <View style={styles.wrapper}>
                    <LinearGradient
                        colors={['rgba(0,164,255,0.8)', 'transparent']}
                        start={[0, 0]}
                        end={[1, 1]}
                        style={styles.background}
                    />
                    <LinearGradient
                        colors={['rgba(17,179,63,0.8)', 'transparent']}
                        start={[0, 0]}
                        end={[1, 1]}
                        style={styles.background}
                    />
                    <LinearGradient
                        colors={['rgba(136,42,168,0.8)', 'transparent']}
                        start={[0, 0]}
                        end={[1, 1]}
                        style={styles.background}
                    />
                    <LinearGradient
                        colors={['rgba(177,128,36,0.8)', 'transparent']}
                        start={[0, 0]}
                        end={[1, 1]}
                        style={styles.background}
                    />
                </View>

                <View>
                    <Image source={require('../../assets/bg-image.png')} style={styles.image}/>
                </View>
                <View>
                    <Image source={require('../../assets/bg-image-second.png')} style={styles.image}/>
                </View>

            </View>
        </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex:1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal:16,
    },
    wrapper: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    headerText: {
        fontSize: 30,
        marginBottom: 20,
        fontWeight: 'bold',
        color: '#000'
    },
    background: {
        width:cardWidth,
        height: 160,
        borderRadius: 20,
    },
    image: {
        width: width-42,
        height: 200,
        marginTop: 20,
        borderRadius: 20,
    }
});
