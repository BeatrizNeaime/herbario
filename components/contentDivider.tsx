import {StyleSheet, Text, View} from 'react-native'
import React from 'react'
import Content from "@/components/content";
import Divider from "@/components/divider";
import {scale} from "@/utils/styling";
import Typo from "@/components/typo";
import {Colors} from "@/constants/theme";
import typo from "@/components/typo";
import {ContentDividerProps} from "@/types";

const ContentDivider = ({text, typoStyle, dividerStyle}: ContentDividerProps) => {
    return (
        <View style={{
            width: "100%"
        }}>
            <Divider style={{marginTop: scale(8), ...dividerStyle}}/>
            <Typo
                style={{
                    alignSelf: "center",
                    marginTop: scale(4),
                    ...typoStyle
                }}
                color={Colors.dark.gray}
                size={12}
            >
                {text}
            </Typo>
            <Divider style={{marginTop: scale(4), marginBottom: scale(8), ...dividerStyle}}/>
        </View>
    )
}
export default ContentDivider
