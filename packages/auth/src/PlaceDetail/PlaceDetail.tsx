import { ScrollView, View, Image } from 'react-native';
import { Button } from '@stay/ui';

import { PlaceHeader } from './PlaceHeader';
import { PlaceDescription } from './PlaceDescription';
import { PlaceLocation } from './PlaceLocation';
import { PlaceExtraInfo } from './PlaceExtraInfo';
import { SimilarPlaces } from './SimilarPlaces';

type PlaceDetailProps = {
    image: any;
};

export function PlaceDetail({ image }: PlaceDetailProps) {
    return (
        <ScrollView>
            {/* Imagen principal */}
            <Image source={image} style={{ width: '100%', height: 280 }} />

            <View style={{ padding: 16, gap: 32 }}>
                <PlaceHeader />

                <PlaceDescription />

                <View style={{ paddingTop: 16, borderTopWidth: 1, borderTopColor: '#E5E5E5' }}>
                    <PlaceLocation />
                </View>

                <View style={{ paddingTop: 16, borderTopWidth: 1, borderTopColor: '#E5E5E5' }}>
                    <PlaceExtraInfo />
                </View>

                <Button 
                    style={{ 
                        backgroundColor: '#FF7A00', 
                        paddingVertical: 16,
                        borderRadius: 12 
                    }}
                    textStyle={{ 
                        color: 'white', 
                        textAlign: 'center',
                        fontWeight: '600' 
                    }}
                >
                    Agregar a mi viaje
                </Button>

                <View style={{ paddingTop: 16, borderTopWidth: 1, borderTopColor: '#E5E5E5' }}>
                    <SimilarPlaces />
                </View>
            </View>
        </ScrollView>
    );
}