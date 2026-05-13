import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  navigationBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    height: 80,
  },
  navButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 12,
  },
  navButtonActive: {
    backgroundColor: '#eff6ff',
    borderBottomWidth: 3,
    borderBottomColor: '#3b82f6',
  },
  navButtonText: {
    fontSize: 12,
    textAlign: 'center',
    color: '#6b7280',
    fontWeight: '500',
  },
});

export default styles;
