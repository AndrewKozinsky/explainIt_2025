import unittest

from phrase_units import phrase_units


def parts(text, language="en"):
    encoded = text.encode("utf-16-le")
    return [[encoded[2*r["start"]:2*r["end"]].decode("utf-16-le") for r in ranges]
            for ranges in phrase_units(text, language)]


class PhraseUnitsTest(unittest.TestCase):
    def test_greeting(self):
        self.assertEqual(parts("Good luck with that."), [["Good luck"], ["with"]])

    def test_progressive_and_article(self):
        self.assertEqual(parts("The cop with the black hair threaded with gray is sitting on the sofa next to me."),
                         [["is sitting"]])

    def test_question_and_infinitive(self):
        self.assertEqual(parts("How else are you possibly supposed to remember their names in a high-stress situation?"),
                         [["are", "supposed"], ["to remember"]])

    def test_modal_and_infinitive(self):
        self.assertEqual(parts("I pause, wondering if this would be the right time to demand a lawyer."),
                         [["would be"], ["to demand"]])

    def test_other_sentences(self):
        self.assertEqual(parts("🙂 She is waiting to go to London."), [["is waiting"], ["to go"]])
        self.assertEqual(parts("They have been waiting."), [["have been waiting"]])
        self.assertEqual(parts("She looked the word up."), [["looked", "up"]])
        self.assertEqual(parts("It is cold."), [])
        self.assertEqual(parts("They gave it up."), [["gave", "up"]])

    def test_other_languages(self):
        for language, text, expected in [
            ("es", "El gato está durmiendo en la silla.", [["está durmiendo"]]),
            ("es", "Luis se sumergió en el agua.", [["se sumergió"]]),
            ("de", "Wir stehen heute früh auf.", [["stehen", "auf"]]),
            ("de", "Sie hat das Buch gelesen.", [["hat", "gelesen"]]),
            ("fr", "Elle a perdu sa clé.", [["a perdu"]]),
            ("it", "Sta leggendo il giornale.", [["Sta leggendo"]]),
            ("ru", "Мы будем читать вечером.", [["будем читать"]]),
            ("tr", "Bugün eve gidiyorum.", []),
        ]:
            with self.subTest(language=language, text=text):
                self.assertEqual(parts(text, language), expected)
