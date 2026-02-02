# 🚀 Antigravity Mock Banking App 개선 제안서

이 문서는 프로젝트의 **사용성(Usability)**, **확장성(Scalability)**, 및 **AI 에이전트 상호작용(AI Interaction)**을 획기적으로 개선하기 위한 5가지 제안 사항을 기술합니다.

---

## 1. ♿ 사용성: 접근성(Accessibility) 강화

### 🔍 문제점
현재 `AccountCard`나 `TransactionList` 등 주요 UI 컴포넌트가 `Text`와 `View`로만 구성되어 있어, 시각 장애인 사용자를 위한 스크린 리더(TalkBack, VoiceOver) 지원이 부족합니다. 예를 들어 잔액이나 송금 버튼의 의미를 명확하게 전달하지 못할 수 있습니다.

### 💡 제안
React Native의 접근성 API를 활용하여 모든 인터랙티브 요소에 명확한 레이블과 힌트를 제공합니다.

### 💻 적용 예시
**src/components/AccountCard.tsx**
```typescript
<TouchableOpacity
  onPress={onTransferPress}
  accessibilityLabel="송금하기"
  accessibilityHint="친구에게 돈을 보낼 수 있는 화면으로 이동합니다"
  accessibilityRole="button"
>
  <Text>송금</Text>
</TouchableOpacity>
```

---

## 2. 🌙 사용성: 다크 모드(Dark Mode) 및 동적 테마 지원

### 🔍 문제점
`constants/theme.ts`에 색상이 하드코딩되어 있어, 사용자의 기기 설정(다크 모드)을 반영하지 못합니다. 이는 야간 사용 시 눈의 피로를 유발할 수 있습니다.

### 💡 제안
`useColorScheme` 훅과 Context API를 결합하여 테마 시스템을 동적으로 변경할 수 있도록 구조를 개선합니다.

### 💻 적용 예시
**src/constants/theme.ts**
```typescript
export const getThemeColors = (isDark: boolean) => ({
  background: isDark ? '#121212' : '#F8F9FA',
  text: isDark ? '#FFFFFF' : '#1A1A1A',
  // ...
});
```

---

## 3. 🛡️ 확장성: 중앙화된 에러 핸들링 및 로깅

### 🔍 문제점
현재 `api.ts`에서 에러 발생 시 `console.error`만 호출하고 빈 배열을 반환합니다. 이는 사용자가 앱이 멈춘 것인지 데이터가 없는 것인지 알기 어렵게 하며, 운영 환경에서 에러 추적이 불가능합니다.

### 💡 제안
1. **React Error Boundary**를 도입하여 앱 비정상 종료를 방지하고 사용자 친화적인 에러 화면을 표시합니다.
2. **Global Toast/Snackbar** 시스템을 연동하여 API 실패 시 사용자에게 알림을 줍니다.

### 💻 적용 예시
**App.tsx**
```tsx
<ErrorBoundary FallbackComponent={ErrorFallback}>
  <QueryClientProvider client={queryClient}>
    {/* ... */}
  </QueryClientProvider>
</ErrorBoundary>
```

---

## 4. 🤖 AI 상호작용: 시맨틱 ID (Semantic testID) 적용

### 🔍 문제점
AI 에이전트(또는 자동화 테스트 도구)가 화면의 특정 요소(예: 잔액 텍스트, 송금 버튼)를 식별할 때 구조적 위치에 의존해야 하므로 불안정합니다.

### 💡 제안
주요 데이터 표시 영역과 버튼에 고유하고 의미 있는 `testID`를 부여합니다. 이는 AI가 앱의 구조를 "이해"하고 조작하는 데 필수적인 "핸들" 역할을 합니다.

### 💻 적용 예시
**src/screens/HomeScreen.tsx**
```tsx
<Text testID="account-balance-value" style={styles.balance}>
  {formatCurrency(account.balance)}
</Text>
<TouchableOpacity testID="btn-quick-transfer" onPress={handleTransferPress}>
  {/* ... */}
</TouchableOpacity>
```

---

## 5. 🎙️ AI 상호작용: AI 음성/채팅 비서 진입점 구축

### 🔍 문제점
사용자가 AI 에이전트에게 "엄마에게 5만원 보내줘"와 같은 자연어 명령을 내릴 수 있는 인터페이스가 존재하지 않습니다.

### 💡 제안
하단 탭 바 위쪽이나 우측 하단에 **Floating Action Button (FAB)** 형태로 AI 비서 호출 버튼을 배치합니다. 이를 통해 텍스트/음성 입력 모달을 띄울 수 있습니다.

### 💻 적용 예시
**src/navigation/BottomTabNavigator.tsx**
```tsx
<View style={{ position: 'absolute', bottom: 20, right: 20 }}>
  <TouchableOpacity
    testID="btn-ai-assistant"
    style={styles.fab}
    onPress={() => setAiModalVisible(true)}
  >
    <Text>🤖</Text>
  </TouchableOpacity>
</View>
```
