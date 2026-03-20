import { Pressable, Text, View } from 'react-native';

import { useSignOut } from 'src/entities/authorization';
import { useAuthUserContext } from 'src/shared/contexts/auth-user-context';

export const UserProfileScreen = () => {
    const signOut = useSignOut();
    const { userId, token } = useAuthUserContext();

    return (
        <View
            style={{
                flex: 1,
                backgroundColor: 'white',
                justifyContent: 'center',
                alignItems: 'center',
            }}
        >
            <Pressable onPress={signOut} style={{ padding: 10, backgroundColor: 'red', borderRadius: 10 }}>
                <Text style={{}}>Sign Out</Text>
            </Pressable>
            <Text>Token: {token}</Text>
            <Text>User ID: {userId}</Text>
        </View>
    );
};
