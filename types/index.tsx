import { TextProps, TextStyle, ViewStyle } from "react-native";

export type ScreenWrapperProps = {
  style?: ViewStyle;
  children: React.ReactNode;
};

export type TypoProps = {
  size?: number;
  color?: string;
  fontWeight?: TextStyle["fontWeight"];
  children: any | null;
  style?: TextStyle;
  textProps?: TextProps;
  isTitle?: boolean;
};

export type HomeOptions = {
  title: string;
  icon: React.ReactNode;
  bgColor: string;
  routeName?: any;
};

export type HeaderProps = {
  title?: string;
  subtitle?: string;
  style?: ViewStyle;
};

export type PlantProps = {
  index: number;
  name: string;
  subtitle: string;
};

export type ListItemProps = {
  index: number;
  data: any;
};

export type DividerProps = {
  style?: ViewStyle;
};

export type PlantContentProps = {
  title: string;
  content: string;
};

export type SafetyItemProps = {
    title?: string;
    text: string;
    color?: string;
}

export type BlessingListProps = {
    index: number;
    title: string;
    category: string;
    herbs: string[];
    purpose: string;
}

export type ContentDividerProps = {
    text: string;
    dividerStyle?: ViewStyle;
    typoStyle?: TextStyle;
}
